// Mocked only: no network, no email, no database.
import { assertEquals } from "jsr:@std/assert@1";
import { parseContactRequest } from "./contact-schema.ts";

const BASE = {
  firstName: "Maria", lastName: "Lopez", email: "maria@example.com", phone: "8325550100",
  smsConsent: false, website: "", message: "I would like to remodel my bathroom.",
};

const FIT = {
  ...BASE,
  jobType: "Fit form: Master bath",
  area: "Heights",
  message: "Fit form answers for my bathroom remodel.\nBathroom: Master",
  source: "bathroom-fit", bathroom: "Master", ownerOccupied: "", budget: "$30k+",
  heardFrom: "Nextdoor", tierShown: "All three",
};

function ok(raw: Record<string, unknown>) {
  const parsed = parseContactRequest(raw);
  if (parsed.kind !== "ok") throw new Error(`expected ok, got ${parsed.kind}`);
  return parsed.data;
}

function invalid(raw: Record<string, unknown>): string[] {
  const parsed = parseContactRequest(raw);
  if (parsed.kind !== "invalid") throw new Error(`expected invalid, got ${parsed.kind}`);
  return parsed.details;
}

Deno.test("existing callers without the new keys parse exactly as before", () => {
  assertEquals(ok({ ...BASE, jobType: "Full bathroom", timing: "1-3 months" }), {
    firstName: "Maria", lastName: "Lopez", email: "maria@example.com", phone: "8325550100",
    smsConsent: false, message: "I would like to remodel my bathroom.",
    jobType: "Full bathroom", timing: "1-3 months",
  });
});

Deno.test("fit form: all keys are accepted and trimmed, an empty ownerOccupied is allowed", () => {
  const data = ok({ ...FIT, bathroom: "  Master ", heardFrom: " Nextdoor  ", tierShown: " All three " });
  assertEquals(
    [data.source, data.bathroom, data.ownerOccupied, data.budget, data.heardFrom, data.tierShown],
    ["bathroom-fit", "Master", "", "$30k+", "Nextdoor", "All three"],
  );
});

Deno.test("fit form: heardFrom is required when the source is bathroom-fit", () => {
  const { heardFrom: _omitted, ...withoutHeardFrom } = FIT;
  assertEquals(invalid(withoutHeardFrom), ["Please tell us how you heard about us"]);
  assertEquals(invalid({ ...FIT, heardFrom: "" }), ["Please tell us how you heard about us"]);
  assertEquals(invalid({ ...FIT, heardFrom: "   " }), ["Please tell us how you heard about us"]);
});

Deno.test("heardFrom is not required without the fit source", () => {
  assertEquals(ok({ ...BASE, source: "" }).source, "");
  assertEquals(ok({ ...BASE, budget: "Not sure" }).budget, "Not sure");
});

Deno.test("a source other than bathroom-fit or empty is rejected", () => {
  assertEquals(invalid({ ...FIT, source: "something-else" }), ["Invalid source"]);
  assertEquals(invalid({ ...BASE, source: "Bathroom-Fit" }), ["Invalid source"]);
  assertEquals(invalid({ ...BASE, source: 5 }).length, 1);
});

Deno.test("each new key has its max length", () => {
  const cases: Array<[string, number, string]> = [
    ["source", 40, "Source too long"],
    ["bathroom", 40, "Bathroom answer too long"],
    ["ownerOccupied", 40, "Owner answer too long"],
    ["budget", 40, "Budget answer too long"],
    ["heardFrom", 60, "Heard from answer too long"],
    ["tierShown", 120, "Tier answer too long"],
  ];
  for (const [key, max, message] of cases) {
    if (key !== "source") assertEquals(ok({ ...FIT, [key]: "x".repeat(max) })[key as "budget"], "x".repeat(max));
    assertEquals(invalid({ ...FIT, [key]: "x".repeat(max + 1) }).includes(message), true, key);
  }
});

Deno.test("the honeypot short circuits before validation, even for an invalid fit form", () => {
  assertEquals(parseContactRequest({ website: "http://spam.example", source: "nope" }), { kind: "honeypot" });
  assertEquals(parseContactRequest({ ...FIT, heardFrom: "", website: "x" }), { kind: "honeypot" });
  assertEquals(parseContactRequest({ ...FIT, website: "   " }).kind, "ok");
});

Deno.test("unknown extra keys are dropped", () => {
  const data = ok({ ...FIT, formType: "contact", isAdmin: true, category: "lead" }) as Record<string, unknown>;
  for (const key of ["website", "formType", "isAdmin", "category"]) assertEquals(key in data, false, key);
});
