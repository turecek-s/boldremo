// Mocked only: no network, no email, no database.
import { assertEquals } from "jsr:@std/assert@1";
import type { Classification } from "./lead-sorter.ts";
import {
  type ContactSubmission,
  type CrmLead,
  type OutgoingEmail,
  processSubmission,
  type SubmissionRow,
} from "./process-submission.ts";

const OWNER = "info@boldremo.com";

const EXPECTED_BODY = `Hi Maria,

Thank you for contacting BoldREMO. We received your message, and Stan will get back to you personally.

In the meantime, feel free to look around:
- Our bathroom remodeling work: https://www.boldremo.com
- Our bathroom cost calculator: https://www.boldremo.com/cost-calculator/

Best regards,
Stan Turecek
BoldREMO, bathroom and kitchen remodeling in Houston
(832) 513-5737 | https://www.boldremo.com`;

function submission(over: Partial<ContactSubmission> = {}): ContactSubmission {
  return {
    firstName: "Maria", lastName: "Lopez", email: "maria@example.com", phone: "8325550100",
    message: "I would like to remodel my bathroom.", smsConsent: false, formType: "contact",
    detailLines: ["Job type: Full bathroom", "Area: Heights"], ...over,
  };
}

function run(
  sub: ContactSubmission,
  result: Classification,
  fail: { email?: (mail: OutgoingEmail) => boolean; save?: boolean; crm?: boolean } = {},
) {
  const rows: SubmissionRow[] = [];
  const crm: CrmLead[] = [];
  const emails: OutgoingEmail[] = [];
  const logs: string[] = [];
  const done = processSubmission(sub, {
    classify: () => Promise.resolve(result),
    saveSubmission: (row) => {
      rows.push(row);
      return Promise.resolve({ error: fail.save ? "42501 permission denied" : null });
    },
    forwardToCrm: (lead) => {
      crm.push(lead);
      return fail.crm ? Promise.reject(new Error("crm down")) : Promise.resolve();
    },
    sendEmail: (mail) => {
      if (fail.email?.(mail)) return Promise.reject(new Error(`smtp failed for ${mail.to}`));
      emails.push(mail);
      return Promise.resolve();
    },
    gmailUser: OWNER,
    logError: (m) => logs.push(m),
  });
  return done.then((returned) => ({ returned, rows, crm, emails, logs }));
}

/** Words only, so the HTML can be compared with the plain text. */
function htmlToWords(html: string): string {
  return html.replace(/<[^>]+>/g, " ").replace(/&#039;/g, "'").replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim();
}

const LEAD: Classification = { category: "lead", reason: "Homeowner", method: "ai" };
const VENDOR: Classification = { category: "vendor", reason: "Plumber", method: "ai" };
const SPAM: Classification = { category: "spam", reason: "Sales pitch keyword: SEO", method: "rules" };

Deno.test("lead: forwarded to the CRM exactly as before, with no category field", async () => {
  const { crm } = await run(submission(), LEAD);
  assertEquals(crm, [{
    firstName: "Maria", lastName: "Lopez", email: "maria@example.com", phone: "8325550100",
    message: "I would like to remodel my bathroom.", smsConsent: false, formType: "contact",
    details: "Job type: Full bathroom | Area: Heights",
  }]);
  assertEquals("category" in crm[0]!, false);
});

Deno.test("lead: exactly one confirmation email with the exact subject and body", async () => {
  const { emails } = await run(submission(), LEAD);
  const toSubmitter = emails.filter((m) => m.to === "maria@example.com");
  assertEquals(toSubmitter.length, 1);
  const mail = toSubmitter[0]!;
  assertEquals(mail.subject, "Thanks for reaching out to BoldREMO");
  assertEquals(mail.from, `BoldREMO <${OWNER}>`);
  assertEquals(mail.replyTo, OWNER);
  assertEquals(mail.text, EXPECTED_BODY);
  assertEquals(htmlToWords(mail.html), EXPECTED_BODY.replace(/^- /gm, "").replace(/\s+/g, " "));
  assertEquals(emails.length, 2);
});

Deno.test("lead: first name is escaped in HTML and line breaks are removed", async () => {
  const { emails } = await run(submission({ firstName: "Ann\r\nBcc: x@y.z <b>" }), LEAD);
  const mail = emails.find((m) => m.to === "maria@example.com")!;
  assertEquals(mail.text!.split("\n")[0], "Hi Ann Bcc: x@y.z <b>,");
  assertEquals(mail.html.split("\n")[0], "<p>Hi Ann Bcc: x@y.z &lt;b&gt;,</p>");
  assertEquals(mail.html.includes("<b>"), false);
});

Deno.test("lead: empty first name is greeted with Hi there,", async () => {
  const { emails } = await run(submission({ firstName: "  " }), LEAD);
  const mail = emails.find((m) => m.to === "maria@example.com")!;
  assertEquals(mail.text!.split("\n")[0], "Hi there,");
  assertEquals(mail.html.split("\n")[0], "<p>Hi there,</p>");
});

Deno.test("lead: a failed confirmation email is logged without personal data and does not throw", async () => {
  const { returned, logs, emails } = await run(submission(), LEAD, { email: (m) => m.to !== OWNER });
  assertEquals(returned.category, "lead");
  assertEquals(emails.map((m) => m.to), [OWNER]);
  assertEquals(logs, ["Lead confirmation email failed: Error"]);
});

Deno.test("lead from the partnership form gets no confirmation email", async () => {
  const { emails } = await run(submission({ formType: "partnership" }), LEAD);
  assertEquals(emails.map((m) => m.to), [OWNER]);
});

Deno.test("vendor: forwarded with category vendor and no email to the submitter", async () => {
  const { crm, emails } = await run(submission({ formType: "partnership" }), VENDOR);
  assertEquals(crm.length, 1);
  assertEquals(crm[0]!.category, "vendor");
  assertEquals(crm[0]!.formType, "partnership");
  assertEquals(emails.map((m) => m.to), [OWNER]);
});

Deno.test("vendor from the contact form: category vendor, no email to the submitter", async () => {
  const { crm, emails } = await run(submission(), VENDOR);
  assertEquals(crm[0]!.category, "vendor");
  assertEquals(emails.map((m) => m.to), [OWNER]);
});

Deno.test("spam: not forwarded, no emails at all, still saved as spam", async () => {
  const { returned, crm, emails, rows } = await run(submission(), SPAM);
  assertEquals(returned.category, "spam");
  assertEquals(crm, []);
  assertEquals(emails, []);
  assertEquals(rows.length, 1);
  assertEquals(rows[0]!.category, "spam");
});

Deno.test("owner email subject has the [Lead] or [Vendor] prefix", async () => {
  const lead = await run(submission(), LEAD);
  const vendor = await run(submission(), VENDOR);
  assertEquals(
    lead.emails.find((m) => m.to === OWNER)!.subject,
    "[Lead] New Contact Form Submission from Maria Lopez",
  );
  assertEquals(
    vendor.emails.find((m) => m.to === OWNER)!.subject,
    "[Vendor] New Contact Form Submission from Maria Lopez",
  );
});

Deno.test("the sorter result is saved on the row, with the form answers in the message", async () => {
  const { rows } = await run(submission({ smsConsent: true }), LEAD);
  assertEquals(rows, [{
    first_name: "Maria", last_name: "Lopez", email: "maria@example.com", phone: "8325550100",
    message: "I would like to remodel my bathroom.\n\nJob type: Full bathroom\nArea: Heights",
    sms_consent: true, category: "lead", category_reason: "Homeowner", category_method: "ai",
  }]);
});

Deno.test("a failed save or CRM forward is logged and the lead still gets both emails", async () => {
  const { emails, logs } = await run(submission(), LEAD, { save: true, crm: true });
  assertEquals(emails.length, 2);
  assertEquals(logs, [
    "Contact submission was not saved: 42501 permission denied",
    "CRM forward failed: Error",
  ]);
});

Deno.test("a sorter that throws is treated as a lead", async () => {
  const crm: CrmLead[] = [];
  const returned = await processSubmission(submission(), {
    classify: () => Promise.reject(new Error("boom")),
    saveSubmission: () => Promise.resolve({ error: null }),
    forwardToCrm: (lead) => { crm.push(lead); return Promise.resolve(); },
    sendEmail: () => Promise.resolve(),
    gmailUser: OWNER,
    logError: () => {},
  });
  assertEquals([returned.category, returned.method], ["lead", "fallback"]);
  assertEquals(crm.length, 1);
});
