/**
 * What the fields of the two forms may contain. public/api/send.php checks the same rules again on the server, so change
 * them in both places.
 */

/** The most letters in a field. */
export const MOST = { line: 150, cities: 300, message: 5000 };

const count = (text: string, letters: RegExp) => text.match(letters)?.length ?? 0;

/** Names in any language, but no numbers, addresses or code. */
const isName = (name: string) => count(name, /[\p{L}\p{M}]/gu) >= 2 && !/[\d@<>{}[\]\\|#$%^*=+_~:;!?"]/.test(name);

const isEmail = (email: string) =>
  /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i.test(email) && email.indexOf("@") <= 64;

/** An Indian number has 10 digits, with or without 0, 91 or +91 before it. Any other country needs + and its code. */
function isPhone(phone: string) {
  const number = phone.replace(/[\s()-]/g, "").replace(/^00/, "+");
  if (/^\+(?!91)/.test(number)) return /^\+[1-9]\d{7,14}$/.test(number);
  const own = number.replace(/^(\+91|(91|0)(?=\d{10}$))/, "");
  return /^[1-9]\d{9}$/.test(own) && !/^(\d)\1+$/.test(own);
}

/** While somebody types a phone number: leaves out letters, and digits beyond the longest number there can be. */
export function tidyPhone(phone: string) {
  const text = phone
    .trimStart()
    .replace(/[^\d+\s()-]/g, "")
    .replace(/(?!^)\+/g, "");
  const start = text.replace(/[\s()-]/g, "");
  const most = /^\+91/.test(start) ? 12 : /^\+/.test(start) ? 15 : /^00/.test(start) ? 17 : /^0/.test(start) ? 11 : /^91/.test(start) ? 12 : 10;
  let digits = 0;
  let end = 0;
  while (end < text.length && !(/\d/.test(text[end]) && ++digits > most)) end++;
  return text.slice(0, end);
}

/** For every field: what is wrong with it, or undefined. An empty field that has to be filled in is wrong too. */
export const checks = {
  name: (v: string) => (isName(v) ? undefined : v ? "Please enter your name in letters only." : "Please enter your name."),
  company: (v: string) => (count(v, /[\p{L}\p{N}]/gu) >= 2 ? undefined : "Please enter your company or brand."),
  email: (v: string) => (isEmail(v) ? undefined : v ? "This e-mail address is not complete. Example: name@company.com" : "Please enter your e-mail address."),
  phone: (v: string) =>
    isPhone(v)
      ? undefined
      : v
        ? "Please enter a valid 10-digit number. For a number outside India, start with + and the country code."
        : "Please enter your phone number.",
  cities: (v: string) => (!v || /\p{L}/u.test(v) ? undefined : "Please enter names of cities or regions."),
};

/** What is wrong with a field that the visitor has just left. A field that is still empty can wait until the form is sent. */
export function checkOnLeave(field: EventTarget) {
  const { name, value } = field as HTMLInputElement;
  const text = value?.trim();
  return text && name in checks ? checks[name as keyof typeof checks](text) : undefined;
}
