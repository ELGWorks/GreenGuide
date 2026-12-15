/**
 * EMAIL SENDING IS INTENTIONALLY NOT IMPLEMENTED IN THIS TEMPLATE.
 *
 * The form, validation, privacy-consent checkbox, honeypot and rate limit are all finished.
 * The only missing piece is this function. Until it is filled in, the form answers visitors with
 * "Messaging is temporarily unavailable. Please email us at ..." (HTTP 503).
 *
 * To finish it for a client, pick a provider (Resend, Web3Forms, Formspree, SMTP...), send the
 * message here and return "sent". See README.md > "Contact form". Remember to add the provider
 * to `privacy.thirdParties` in site.ts so the Privacy Notice stays accurate.
 */

export interface ContactMessage {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export type DeliveryResult = "sent" | "not-configured" | "failed";

export async function deliverMessage(message: ContactMessage): Promise<DeliveryResult> {
  void message; // used once a provider is wired in
  return "not-configured";
}
