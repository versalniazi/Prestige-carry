/** Shared contact-form schema & validation (used by the client form and the API route). */

export const serviceOptions = [
  "Digital Marketing",
  "Website Development",
  "Graphic Design",
  "Multiple Services",
  "Other",
] as const;

export const budgetOptions = [
  "Not sure yet",
  "Under $1,000",
  "$1,000 – $3,000",
  "$3,000 – $7,500",
  "$7,500 – $15,000",
  "$15,000+",
] as const;

export type ContactPayload = {
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  message: string;
  /** Honeypot — must stay empty. */
  website: string;
  /** Timestamp (ms) when the form was rendered; used for a minimum fill-time check. */
  startedAt: number;
};

export type ContactErrors = Partial<Record<"name" | "email" | "service" | "message" | "company" | "budget", string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const LIMITS = { name: 100, email: 254, company: 120, message: 5000, messageMin: 20 } as const;

export function validateContact(p: Partial<ContactPayload>): ContactErrors {
  const errors: ContactErrors = {};
  const name = (p.name ?? "").trim();
  const email = (p.email ?? "").trim();
  const message = (p.message ?? "").trim();
  const company = (p.company ?? "").trim();

  if (!name) errors.name = "Please enter your full name.";
  else if (name.length < 2) errors.name = "Your name looks too short.";
  else if (name.length > LIMITS.name) errors.name = `Please keep your name under ${LIMITS.name} characters.`;

  if (!email) errors.email = "Please enter your email address.";
  else if (email.length > LIMITS.email || !EMAIL_RE.test(email)) errors.email = "Please enter a valid email address.";

  if (company.length > LIMITS.company) errors.company = `Please keep this under ${LIMITS.company} characters.`;

  if (!p.service || !(serviceOptions as readonly string[]).includes(p.service))
    errors.service = "Please choose the service you’re interested in.";

  if (p.budget && !(budgetOptions as readonly string[]).includes(p.budget)) errors.budget = "Please choose a valid option.";

  if (!message) errors.message = "Please tell us a little about your project.";
  else if (message.length < LIMITS.messageMin)
    errors.message = `Please add a bit more detail (at least ${LIMITS.messageMin} characters).`;
  else if (message.length > LIMITS.message) errors.message = `Please keep your message under ${LIMITS.message} characters.`;

  return errors;
}
