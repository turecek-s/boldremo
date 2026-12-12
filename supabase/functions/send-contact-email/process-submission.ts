// What happens to a contact or partnership form submission after it passed the honeypot,
// rate limit and validation. All outside effects come in as deps so this can be tested without a network.
import type { Classification, SubmissionInput } from "./lead-sorter.ts";

export interface ContactSubmission {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
  smsConsent: boolean;
  formType: "contact" | "partnership";
  /** Qualifying answers, one per line, already labeled. */
  detailLines: string[];
  /** "bathroom-fit" for the fit form; absent for every other form. */
  source?: string;
  /** Fit form answers. They are already written out in the message. */
  fitForm?: FitFormAnswers;
}

export const FIT_SOURCE = "bathroom-fit";

export interface FitFormAnswers {
  bathroom: string;
  ownerOccupied: string;
  budget: string;
  heardFrom: string;
  tierShown: string;
}

export interface CrmLead {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
  smsConsent: boolean;
  formType: string;
  details: string;
  category?: "vendor";
  // Sent only for fit form submissions.
  source?: string;
  bathroom?: string;
  ownerOccupied?: string;
  budget?: string;
  heardFrom?: string;
  tierShown?: string;
}

export interface SubmissionRow {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  message: string;
  sms_consent: boolean;
  category: string;
  category_reason: string;
  category_method: string;
}

export interface OutgoingEmail {
  from: string;
  to: string;
  replyTo?: string;
  subject: string;
  text?: string;
  html: string;
}

export interface FlowDeps {
  classify: (input: SubmissionInput) => Promise<Classification>;
  /** Resolves with an error summary (no personal data) when the save failed. */
  saveSubmission: (row: SubmissionRow) => Promise<{ error: string | null }>;
  forwardToCrm: (lead: CrmLead) => Promise<void>;
  sendEmail: (mail: OutgoingEmail) => Promise<void>;
  gmailUser: string;
  now?: () => Date;
  logError?: (message: string) => void;
}

export const CONFIRMATION_SUBJECT = "Thanks for reaching out to BoldREMO";

export function escapeHtml(text: string): string {
  if (!text) return "";
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function greeting(firstName: string): string {
  const name = (firstName ?? "").replace(/[\r\n]+/g, " ").trim();
  return name ? `Hi ${name},` : "Hi there,";
}

export function buildConfirmationEmail(firstName: string): { subject: string; text: string; html: string } {
  const hello = greeting(firstName);
  const text = [
    hello,
    "",
    "Thank you for contacting BoldREMO. We received your message, and Stan will get back to you personally.",
    "",
    "In the meantime, feel free to look around:",
    "- Our bathroom remodeling work: https://www.boldremo.com",
    "- See if BoldREMO is a fit for your bathroom: https://www.boldremo.com/bathroom-fit/",
    "",
    "Best regards,",
    "Stan Turecek",
    "BoldREMO, bathroom and kitchen remodeling in Houston",
    "(832) 513-5737 | https://www.boldremo.com",
  ].join("\n");
  const html = [
    `<p>${escapeHtml(hello)}</p>`,
    "<p>Thank you for contacting BoldREMO. We received your message, and Stan will get back to you personally.</p>",
    "<p>In the meantime, feel free to look around:</p>",
    "<ul>",
    '<li>Our bathroom remodeling work: <a href="https://www.boldremo.com">https://www.boldremo.com</a></li>',
    '<li>See if BoldREMO is a fit for your bathroom: <a href="https://www.boldremo.com/bathroom-fit/">https://www.boldremo.com/bathroom-fit/</a></li>',
    "</ul>",
    "<p>Best regards,<br>",
    "Stan Turecek<br>",
    "BoldREMO, bathroom and kitchen remodeling in Houston<br>",
    '(832) 513-5737 | <a href="https://www.boldremo.com">https://www.boldremo.com</a></p>',
  ].join("\n");
  return { subject: CONFIRMATION_SUBJECT, text, html };
}

function errorName(e: unknown): string {
  return e instanceof Error ? e.name : "unknown error";
}

export async function processSubmission(sub: ContactSubmission, deps: FlowDeps): Promise<Classification> {
  const logError = deps.logError ?? ((m: string) => console.error(m));
  const details = sub.detailLines.join(" | ");
  const savedMessage = sub.detailLines.length > 0 ? `${sub.message}\n\n${sub.detailLines.join("\n")}` : sub.message;

  // The fit form is always a contact form lead and is never sent through the sorter.
  const isFit = sub.source === FIT_SOURCE;
  const formType = isFit ? "contact" : sub.formType;

  // The sorter never throws on its own, but a possible client must survive any surprise.
  let result: Classification;
  if (isFit) {
    result = { category: "lead", reason: "Fit form", method: "rules" };
  } else {
    try {
      result = await deps.classify({
        firstName: sub.firstName, lastName: sub.lastName, email: sub.email, phone: sub.phone,
        message: sub.message, details, formType: sub.formType,
      });
    } catch (e) {
      logError(`Sorter failed: ${errorName(e)}`);
      result = { category: "lead", reason: "Sorter failed, kept as lead", method: "fallback" };
    }
  }

  try {
    const { error } = await deps.saveSubmission({
      first_name: sub.firstName,
      last_name: sub.lastName,
      email: sub.email,
      phone: sub.phone,
      message: savedMessage,
      sms_consent: sub.smsConsent,
      category: result.category,
      category_reason: result.reason,
      category_method: result.method,
    });
    if (error) logError(`Contact submission was not saved: ${error}`);
  } catch (e) {
    logError(`Contact submission was not saved: ${errorName(e)}`);
  }

  // Spam stays in the saved list only: no CRM, no emails.
  if (result.category === "spam") return result;

  const lead: CrmLead = {
    firstName: sub.firstName, lastName: sub.lastName, email: sub.email, phone: sub.phone,
    message: sub.message, smsConsent: sub.smsConsent, formType, details,
  };
  if (result.category === "vendor") lead.category = "vendor";
  if (isFit) {
    lead.source = FIT_SOURCE;
    lead.bathroom = sub.fitForm?.bathroom ?? "";
    lead.ownerOccupied = sub.fitForm?.ownerOccupied ?? "";
    lead.budget = sub.fitForm?.budget ?? "";
    lead.heardFrom = sub.fitForm?.heardFrom ?? "";
    lead.tierShown = sub.fitForm?.tierShown ?? "";
  }
  try {
    await deps.forwardToCrm(lead);
  } catch (e) {
    logError(`CRM forward failed: ${errorName(e)}`);
  }

  const safeFirstName = escapeHtml(sub.firstName);
  const safeLastName = escapeHtml(sub.lastName);
  const prefix = result.category === "vendor" ? "[Vendor]" : "[Lead]";
  const subjectLabel = isFit ? "Fit form: " : "";
  // Fit answers sit in the message one per line, so the owner email keeps those line breaks.
  const messageHtml = isFit ? escapeHtml(sub.message).replace(/\r?\n/g, "<br>") : escapeHtml(sub.message);
  const submittedAt = (deps.now?.() ?? new Date()).toLocaleString();
  try {
    await deps.sendEmail({
      from: deps.gmailUser,
      to: deps.gmailUser,
      subject: `${prefix} ${subjectLabel}New Contact Form Submission from ${safeFirstName} ${safeLastName}`,
      html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${safeFirstName} ${safeLastName}</p>
          <p><strong>Email:</strong> ${escapeHtml(sub.email)}</p>
          <p><strong>Phone:</strong> ${escapeHtml(sub.phone)}</p>
          <p><strong>SMS Consent:</strong> ${sub.smsConsent ? "Yes" : "No"}</p>
          ${sub.detailLines.map((line) => `<p>${escapeHtml(line)}</p>`).join("")}
          <h3>Message:</h3>
          <p>${messageHtml}</p>
          <hr>
          <p style="color: #666; font-size: 12px;">Submitted at: ${submittedAt}</p>
        `,
    });
  } catch (e) {
    logError(`Owner notification email failed: ${errorName(e)}`);
  }

  // Only real leads from the contact form get a confirmation.
  if (result.category === "lead" && formType === "contact") {
    const mail = buildConfirmationEmail(sub.firstName);
    try {
      await deps.sendEmail({
        from: `BoldREMO <${deps.gmailUser}>`,
        to: sub.email,
        replyTo: deps.gmailUser,
        subject: mail.subject,
        text: mail.text,
        html: mail.html,
      });
    } catch (e) {
      logError(`Lead confirmation email failed: ${errorName(e)}`);
    }
  }

  return result;
}
