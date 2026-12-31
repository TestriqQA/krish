<?php
/**
 * Sends the two forms of the website by e-mail: the enquiry form, and the job application form with the CV.
 *
 * - The mail goes out through the company's Gmail mailbox (ACCOUNT) with an app password. That password is only in the file
 *   mail-password.txt on the web server, in the folder above public_html, where no browser can reach it.
 * - Who gets the mail is set in the CMS (Company details). The build writes it to addresses.json, next to this file.
 * - The answer is JSON: {"ok":true}, or {"ok":false,"reason":"..."} with an error status. The reasons for a failure on our
 *   side are in the error log of the server.
 */
declare(strict_types=1);

use PHPMailer\PHPMailer\Exception as MailError;
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\SMTP;

require __DIR__ . '/phpmailer/Exception.php';
require __DIR__ . '/phpmailer/PHPMailer.php';
require __DIR__ . '/phpmailer/SMTP.php';

const ACCOUNT = 'contactus@kiploutdoormedia.com';
const MAX_CV = 5 * 1024 * 1024;

ini_set('display_errors', '0');

function answer(int $status, string $reason = ''): never
{
    http_response_code($status);
    header('Content-Type: application/json');
    header('Cache-Control: no-store');
    echo json_encode($reason === '' ? ['ok' => true] : ['ok' => false, 'reason' => $reason]);
    exit;
}

/** One field of the form, without control characters. Line breaks stay only where they belong. */
function field(string $name, int $max = 150, bool $lines = false): string
{
    $value = $_POST[$name] ?? '';
    if (!is_string($value)) {
        return '';
    }
    $value = str_replace("\r\n", "\n", mb_scrub($value, 'UTF-8'));
    $value = preg_replace($lines ? '/[^\P{Cc}\n\t]+/u' : '/[\p{Cc}\s]+/u', ' ', $value) ?? '';
    return mb_substr(trim($value), 0, $max, 'UTF-8');
}

/* The rules for the fields. The forms check the same ones before they send, see src/lib/formRules.ts. */

function isName(string $name): bool
{
    return preg_match_all('/[\p{L}\p{M}]/u', $name) >= 2 && !preg_match('/[\d@<>{}[\]\\\\|#$%^*=+_~:;!?"]/', $name);
}

/** 10 digits for India, with or without 0, 91 or +91 before them; + and the country code for anywhere else. */
function isPhone(string $phone): bool
{
    $number = (string) preg_replace(['/[\s()-]/', '/^00/'], ['', '+'], $phone);
    if (preg_match('/^\+(?!91)/', $number)) {
        return preg_match('/^\+[1-9]\d{7,14}$/D', $number) === 1;
    }
    $own = (string) preg_replace('/^(\+91|(91|0)(?=\d{10}$))/D', '', $number);
    return preg_match('/^[1-9]\d{9}$/D', $own) && !preg_match('/^(\d)\1+$/D', $own);
}

/** At most 5 messages in ten minutes from one visitor, and 60 in an hour from everybody together. */
function tooMany(string $visitor): bool
{
    $file = fopen(sys_get_temp_dir() . '/forms-' . substr(hash('sha256', __DIR__), 0, 12) . '.json', 'c+');
    if (!$file || !flock($file, LOCK_EX)) {
        return false;
    }
    $sent = json_decode((string) stream_get_contents($file), true);
    $sent = array_values(array_filter(is_array($sent) ? $sent : [], fn($one) => $one[0] > time() - 3600));
    $own = array_filter($sent, fn($one) => $one[1] === $visitor && $one[0] > time() - 600);
    $full = count($own) >= 5 || count($sent) >= 60;
    if (!$full) {
        $sent[] = [time(), $visitor];
    }
    rewind($file);
    ftruncate($file, 0);
    fwrite($file, (string) json_encode($sent));
    fclose($file);
    return $full;
}

/** The ending the CV should have, judged by its content and not only by its name; null for anything else. */
function cvType(string $path, string $name): ?string
{
    $start = (string) file_get_contents($path, false, null, 0, 1024);
    $type = strtolower(pathinfo($name, PATHINFO_EXTENSION));
    $fits = match ($type) {
        'pdf' => str_contains($start, '%PDF-'),
        'docx' => str_starts_with($start, "PK\x03\x04"),
        'doc' => str_starts_with($start, "\xD0\xCF\x11\xE0"),
        default => false,
    };
    return $fits ? $type : null;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    answer(405, 'method');
}
// Only our own pages may use this. Browsers always say where a form comes from.
if (preg_replace('#^https?://#', '', $_SERVER['HTTP_ORIGIN'] ?? '') !== ($_SERVER['HTTP_HOST'] ?? '-')) {
    answer(403, 'origin');
}
// No visitor sees the field "fax"; programs that fill in everything do.
if (field('fax') !== '') {
    answer(400, 'refused');
}

$kind = field('kind');
$name = field('name');
$email = field('email');
$phone = field('phone', 40);
$valid = in_array($kind, ['enquiry', 'job'], true)
    && isName($name)
    && filter_var($email, FILTER_VALIDATE_EMAIL)
    && preg_match('/\.[a-z]{2,}$/iD', $email)
    && isPhone($phone)
    && field('consent') !== '';
if (!$valid) {
    answer(422, 'invalid');
}

$rows = ['Name' => $name];
$cv = null;
if ($kind === 'enquiry') {
    $company = field('company');
    if (preg_match_all('/[\p{L}\p{N}]/u', $company) < 2) {
        answer(422, 'invalid');
    }
    $subject = "Website enquiry: $company ($name)";
    $rows += [
        'Company or brand' => $company,
        'Email' => $email,
        'Phone or WhatsApp' => $phone,
        'Networks' => field('networks', 500),
        'Formats' => field('formats', 2000),
        'Start' => field('timing'),
        'Cities or regions' => field('cities', 300),
        'Message' => field('message', 5000, true),
    ];
} else {
    $role = field('role');
    $file = $_FILES['cv'] ?? null;
    $received = $role !== '' && is_array($file) && $file['error'] === UPLOAD_ERR_OK && is_uploaded_file($file['tmp_name']);
    $type = $received && $file['size'] <= MAX_CV ? cvType($file['tmp_name'], (string) $file['name']) : null;
    if ($type === null) {
        answer(422, 'cv');
    }
    $cv = [$file['tmp_name'], 'CV ' . trim((string) preg_replace('/[^\p{L}\p{M}\p{N}.-]+/u', ' ', $name)) . ".$type"];
    $subject = "Job application: $role ($name)";
    $rows += [
        'Role' => $role,
        'Email' => $email,
        'Phone or WhatsApp' => $phone,
        'About' => field('message', 5000, true),
    ];
}
$rows['Sent from'] = field('page');
$rows = array_filter($rows, fn($value) => $value !== '');

$addresses = json_decode((string) @file_get_contents(__DIR__ . '/addresses.json'), true);
$to = $addresses[$kind] ?? '';
// Google shows an app password as four groups of letters; the spaces do not belong to it
$password = preg_replace('/[^a-z0-9]/i', '', (string) @file_get_contents(dirname(__DIR__, 2) . '/mail-password.txt'));
if ($to === '' || strlen((string) $password) !== 16) {
    error_log('Website form: ' . ($to === '' ? "no address for \"$kind\" in the CMS" : 'mail-password.txt is missing or is not an app password'));
    answer(503, 'setup');
}
if (tooMany(hash_hmac('sha256', $_SERVER['REMOTE_ADDR'] ?? '', $password))) {
    answer(429, 'many');
}

$html = '';
$text = '';
foreach ($rows as $label => $value) {
    $html .= '<tr><td style="padding:8px 20px 8px 0;color:#6d6e71;vertical-align:top;white-space:nowrap">' . $label
        . '</td><td style="padding:8px 0;vertical-align:top">' . nl2br(htmlspecialchars($value)) . '</td></tr>';
    $text .= "$label: $value\n";
}

$mail = new PHPMailer(true);
// PHPMailer sends a message line by line. With a CV of 5 MB these are 90,000 small steps, which took the server most of a
// minute. Here the lines are collected and leave in larger pieces, in the same order.
$mail->setSMTPInstance(new class extends SMTP {
    private string $waiting = '';

    public function client_send($data, $command = '')
    {
        $this->waiting .= $data;
        if ($command === 'DATA' && $data !== "DATA\r\n" && strlen($this->waiting) < 65536) {
            return strlen($data);
        }
        $piece = $this->waiting;
        $this->waiting = '';
        return parent::client_send($piece, $command);
    }
});
try {
    $mail->isSMTP();
    $mail->Host = 'smtp.gmail.com';
    $mail->Port = 465;
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
    $mail->SMTPAuth = true;
    $mail->Username = ACCOUNT;
    $mail->Password = $password;
    $mail->Timeout = 20;
    $mail->CharSet = PHPMailer::CHARSET_UTF8;
    $mail->Encoding = PHPMailer::ENCODING_BASE64;
    $mail->setFrom(ACCOUNT, 'Krish website');
    $mail->addAddress($to);
    $mail->addReplyTo($email, $name);
    $mail->isHTML();
    $mail->Subject = $subject;
    $mail->Body = '<table style="border-collapse:collapse;font:15px/1.5 Arial,sans-serif;color:#1b0f2b">' . $html . '</table>'
        . '<p style="font:13px/1.5 Arial,sans-serif;color:#6d6e71">Reply to this e-mail to answer ' . htmlspecialchars($name) . ' directly.</p>';
    $mail->AltBody = $text;
    if ($cv) {
        $mail->addAttachment($cv[0], $cv[1]);
    }
    $mail->send();
} catch (MailError $error) {
    error_log('Website form: ' . $error->getMessage());
    answer(502, 'mail');
}
answer(200);
