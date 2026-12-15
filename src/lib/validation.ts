export interface ContactPayload {
  name: string;
  email: string;
  phone: string;
  message: string;
  /** Visitor ticked the Privacy Notice checkbox */
  consent: boolean;
}

export type FieldErrors = Partial<Record<keyof ContactPayload, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Shared by the browser form and the API route so rules never drift apart. */
export function validateContact(input: Partial<Record<keyof ContactPayload, unknown>>): {
  ok: boolean;
  data: ContactPayload;
  errors: FieldErrors;
} {
  const data: ContactPayload = {
    name: String(input.name ?? "").trim(),
    email: String(input.email ?? "").trim(),
    phone: String(input.phone ?? "").trim(),
    message: String(input.message ?? "").trim(),
    consent: input.consent === true || input.consent === "on" || input.consent === "true",
  };
  const errors: FieldErrors = {};

  if (data.name.length < 2 || data.name.length > 100) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(data.email) || data.email.length > 200)
    errors.email = "Please enter a valid email address.";
  if (data.phone.length > 30) errors.phone = "Phone number is too long.";
  if (data.message.length < 10) errors.message = "Please write at least 10 characters.";
  if (data.message.length > 3000) errors.message = "Message is too long (max 3000 characters).";

  if (!data.consent) errors.consent = "Please agree to the Privacy Notice to send your message.";

  return { ok: Object.keys(errors).length === 0, data, errors };
}
