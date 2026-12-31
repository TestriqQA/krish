import { asset } from "./site";

/**
 * Sends a form to public/api/send.php, which passes it on by e-mail. It works only on the web server: `next dev` cannot
 * run PHP, so there the answer is always "failed". "cv" means that the attached file is not a PDF or Word document.
 */
export async function sendForm(kind: "enquiry" | "job", data: FormData): Promise<"sent" | "cv" | "failed"> {
  data.set("kind", kind);
  data.set("page", window.location.pathname);
  try {
    const response = await fetch(asset("/api/send.php"), { method: "POST", body: data, signal: AbortSignal.timeout(120_000) });
    const answer: { ok?: boolean; reason?: string } = await response.json();
    if (response.ok && answer.ok) return "sent";
    return answer.reason === "cv" ? "cv" : "failed";
  } catch {
    return "failed";
  }
}

/** For the message that takes the place of a sent form: the form was much longer, so the message can be off the screen. */
export const bringIntoView = (message: HTMLElement | null) => message?.scrollIntoView({ block: "center" });
