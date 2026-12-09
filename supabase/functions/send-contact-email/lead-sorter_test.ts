// Run with: deno test supabase/functions/send-contact-email/
// Mocked only: no network, no email, no database.
import { assertEquals } from "jsr:@std/assert@1";
import { classifyByRules, classifySubmission, type SubmissionInput } from "./lead-sorter.ts";

function sub(message: string, formType = "contact"): SubmissionInput {
  return {
    firstName: "Pat", lastName: "Doe", email: "pat@example.com", phone: "", message, details: "", formType,
  };
}
const ai = (answer: unknown) => () => Promise.resolve(typeof answer === "string" ? answer : JSON.stringify(answer));
const aiMustNotRun = () => Promise.reject(new Error("AI should not be called"));

const CLEAR_SPAM = [
  "We can get your site to the top of search with our SEO package.",
  "Your business is missing from ChatGPT search results. Want a free report?",
  "We rank you for the best keywords in Houston.",
  "I can offer a guest post with a dofollow backlink.",
  "We create Wikipedia pages for growing companies.",
  "Try our AI agent that answers your calls 24/7.",
  "Hire a virtual assistant for $5 per hour.",
  "We provide estimating services and quantity takeoff for contractors.",
  "Accurate take-off and material lists in 24 hours.",
  "Get funded within 48 hours, no credit check.",
  "Have you thought about turning the company into a franchise?",
  "We have buyers interested in purchasing remodeling companies.",
  "Our family office is backing contractors in Texas.",
  "I ran a free website audit and found 14 issues.",
  "We can have your campaign live by Friday.",
  "We do online reputation removal for bad reviews.",
  "Book a quick demo here: calendly.com/growthguy/15min",
];

for (const message of CLEAR_SPAM) {
  Deno.test(`rules: clear pitch is spam: ${message.slice(0, 45)}`, async () => {
    assertEquals(classifyByRules(sub(message))?.category, "spam");
    const result = await classifySubmission(sub(message), { callAi: aiMustNotRun });
    assertEquals([result.category, result.method], ["spam", "rules"]);
  });
}

const HOMEOWNER_WITH_PITCH_WORDS = [
  "I found you at the top of search results. I want to remodel my bathroom.",
  "Saw your reputation online. Can you redo my shower? Wikipedia says tile lasts.",
  "Our home needs a new tub. My nephew does SEO and told me about you.",
  "Looking for estimating services, basically a quote to redo our kitchen.",
];

for (const message of HOMEOWNER_WITH_PITCH_WORDS) {
  Deno.test(`rules: homeowner message with pitch words is not spam: ${message.slice(0, 40)}`, async () => {
    assertEquals(classifyByRules(sub(message)), null);
    const result = await classifySubmission(sub(message), {
      callAi: ai({ category: "lead", confidence: 0.95, reason: "Homeowner asking about their own bathroom" }),
    });
    assertEquals([result.category, result.method], ["lead", "ai"]);
  });
}

Deno.test("rules: ordinary messages are left to the AI step", () => {
  assertEquals(classifyByRules(sub("Need a quote for a tub to shower conversion.")), null);
  assertEquals(classifyByRules(sub("call me 832 555 0100")), null);
  assertEquals(classifyByRules(sub("You have a great reputation, please call me.")), null);
});

Deno.test("rules: partnership form is always vendor, even with pitch words", async () => {
  const input = sub("We are a design studio and also do SEO for our clients.", "partnership");
  assertEquals(classifyByRules(input)?.category, "vendor");
  const result = await classifySubmission(input, { callAi: aiMustNotRun });
  assertEquals([result.category, result.method], ["vendor", "rules"]);
});

for (const category of ["lead", "vendor", "spam"] as const) {
  Deno.test(`ai: confident ${category} is returned as ${category}`, async () => {
    const result = await classifySubmission(sub("Hello, please get back to me about your services."), {
      callAi: ai({ category, confidence: 0.93, reason: "Mocked reason" }),
    });
    assertEquals(result, { category, reason: "Mocked reason", method: "ai" });
  });
}

Deno.test("ai: the submission and an abort signal reach the AI caller", async () => {
  let seen: SubmissionInput | undefined;
  let gotSignal = false;
  await classifySubmission(sub("We are a plumbing crew looking for work."), {
    callAi: (input, signal) => {
      seen = input;
      gotSignal = signal instanceof AbortSignal;
      return Promise.resolve(JSON.stringify({ category: "vendor", confidence: 0.9, reason: "Plumber" }));
    },
  });
  assertEquals(seen?.message, "We are a plumbing crew looking for work.");
  assertEquals(gotSignal, true);
});

for (const category of ["spam", "vendor"] as const) {
  Deno.test(`safety: ${category} below 0.8 confidence falls back to lead`, async () => {
    const result = await classifySubmission(sub("Hi, do you work with other companies?"), {
      callAi: ai({ category, confidence: 0.79, reason: "Not sure" }),
    });
    assertEquals([result.category, result.method], ["lead", "fallback"]);
  });
}

Deno.test("safety: spam at exactly 0.8 confidence is accepted", async () => {
  const result = await classifySubmission(sub("Hi, quick question for the owner."), {
    callAi: ai({ category: "spam", confidence: 0.8, reason: "Pitch" }),
  });
  assertEquals([result.category, result.method], ["spam", "ai"]);
});

Deno.test("safety: low confidence lead stays a lead from the AI", async () => {
  const result = await classifySubmission(sub("asdf test message"), {
    callAi: ai({ category: "lead", confidence: 0.3, reason: "Vague" }),
  });
  assertEquals([result.category, result.method], ["lead", "ai"]);
});

Deno.test("safety: AI error falls back to lead", async () => {
  const result = await classifySubmission(sub("Hi, quick question for the owner."), {
    callAi: () => Promise.reject(new Error("gateway down")),
  });
  assertEquals([result.category, result.method], ["lead", "fallback"]);
});

Deno.test("safety: AI timeout falls back to lead and aborts the call", async () => {
  let aborted = false;
  const result = await classifySubmission(sub("Hi, quick question for the owner."), {
    timeoutMs: 20,
    callAi: (_input, signal) =>
      new Promise<string>(() => {
        signal.addEventListener("abort", () => { aborted = true; });
      }),
  });
  assertEquals([result.category, result.method], ["lead", "fallback"]);
  assertEquals(aborted, true);
});

const BAD_ANSWERS: Array<[string, unknown]> = [
  ["not JSON", "I think this is spam"],
  ["unknown category", { category: "junk", confidence: 0.99, reason: "x" }],
  ["missing confidence", { category: "spam", reason: "x" }],
  ["confidence out of range", { category: "spam", confidence: 7, reason: "x" }],
  ["empty answer", ""],
];
for (const [name, answer] of BAD_ANSWERS) {
  Deno.test(`safety: invalid AI answer (${name}) falls back to lead`, async () => {
    const result = await classifySubmission(sub("Hi, quick question for the owner."), { callAi: ai(answer) });
    assertEquals([result.category, result.method], ["lead", "fallback"]);
  });
}
