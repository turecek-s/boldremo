// What the contact function accepts from a form: the honeypot check and the validation schema.
// Kept apart from index.ts so both can be tested without starting the server.
import { z } from "https://deno.land/x/zod@v3.22.4/mod.ts";

export const FIT_SOURCE = "bathroom-fit";

// Input validation schema
export const ContactSchema = z.object({
  firstName: z.string().min(1, "First name is required").max(50, "First name too long").trim(),
  lastName: z.string().min(1, "Last name is required").max(50, "Last name too long").trim(),
  email: z.string().email("Invalid email address").max(100, "Email too long"),
  phone: z.union([
    z.literal(""),
    z.string().min(10, "Phone number too short").max(20, "Phone number too long").regex(/^[\d\s\-\+\(\)]+$/, "Invalid phone format"),
  ]).optional().default(""),
  message: z.string().min(10, "Message too short").max(2000, "Message too long").trim(),
  smsConsent: z.boolean().optional().default(false),
  // Qualifying answers from the contact form. Optional so older callers keep working.
  jobType: z.string().max(60, "Job type too long").trim().optional(),
  area: z.string().max(60, "Area too long").trim().optional(),
  timing: z.string().max(40, "Timing too long").trim().optional(),
  designIdea: z.string().max(40, "Design answer too long").trim().optional(),
  // Answers from the "Is BoldREMO a fit?" form. Optional so every other caller keeps working.
  source: z.string().trim().max(40, "Source too long")
    .refine((value) => value === "" || value === FIT_SOURCE, "Invalid source").optional(),
  bathroom: z.string().trim().max(40, "Bathroom answer too long").optional(),
  ownerOccupied: z.string().trim().max(40, "Owner answer too long").optional(),
  budget: z.string().trim().max(40, "Budget answer too long").optional(),
  heardFrom: z.string().trim().max(60, "Heard from answer too long").optional(),
  tierShown: z.string().trim().max(120, "Tier answer too long").optional(),
}).superRefine((data, ctx) => {
  if (data.source === FIT_SOURCE && !data.heardFrom) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["heardFrom"],
      message: "Please tell us how you heard about us",
    });
  }
});

export type ContactData = z.infer<typeof ContactSchema>;

// Honeypot check - if filled, it's a bot
export function isHoneypotFilled(data: Record<string, unknown>): boolean {
  const honeypotValue = data.website;
  return typeof honeypotValue === 'string' && honeypotValue.trim().length > 0;
}

export type ParsedRequest =
  | { kind: "honeypot" }
  | { kind: "invalid"; details: string[]; issues: z.ZodIssue[] }
  | { kind: "ok"; data: ContactData };

/** The honeypot is checked before validation, so a bot never learns what is valid. */
export function parseContactRequest(rawData: Record<string, unknown>): ParsedRequest {
  if (isHoneypotFilled(rawData)) return { kind: "honeypot" };
  const result = ContactSchema.safeParse(rawData);
  if (!result.success) {
    return { kind: "invalid", details: result.error.errors.map((e) => e.message), issues: result.error.errors };
  }
  return { kind: "ok", data: result.data };
}
