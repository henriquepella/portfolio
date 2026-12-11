/**
 * Contact form validation, shared by the browser (instant feedback) and the
 * API route (the only check that counts). Plain TypeScript: four fields do
 * not justify shipping a schema library to the client.
 */

export const contactLimits = {
  name: { min: 2, max: 80 },
  email: { min: 3, max: 160 },
  subject: { min: 3, max: 120 },
  message: { min: 10, max: 3000 },
} as const;

export type ContactField = keyof typeof contactLimits;
export type ContactInput = Record<ContactField, string>;
export type ContactFieldError = "invalid" | "tooLong";
export type ContactErrors = Partial<Record<ContactField, ContactFieldError>>;

/** Error codes the API returns; the form maps them to localized copy. */
export type ContactResponse =
  | { ok: true }
  | { ok: false; error: "validation"; fields: ContactErrors }
  | { ok: false; error: "rate_limited" | "delivery_failed" | "bad_request" };

const contactFields = Object.keys(contactLimits) as ContactField[];

// Deliberately loose: one "@", a dot in the domain, no whitespace. The only
// real validation of an address is a reply reaching it.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContact(raw: Record<string, unknown>): {
  data: ContactInput;
  errors: ContactErrors;
} {
  const data = {} as ContactInput;
  const errors: ContactErrors = {};

  for (const field of contactFields) {
    const value = typeof raw[field] === "string" ? raw[field].trim() : "";
    data[field] = value;
    const { min, max } = contactLimits[field];
    if (value.length > max) errors[field] = "tooLong";
    else if (value.length < min) errors[field] = "invalid";
    else if (field === "email" && !EMAIL_PATTERN.test(value)) {
      errors[field] = "invalid";
    }
  }

  return { data, errors };
}

/** Name of the honeypot input: hidden from people, filled in by naive bots. */
export const HONEYPOT_FIELD = "website";
