// The real AI call for the sorter, kept apart so the sorter and its tests load no remote code.
/// <reference types="./ai-gateway-models.d.ts" />
import { streamResponse } from "npm:@lovable.dev/ai-gateway@0.1.22";
import { AI_SYSTEM_PROMPT, buildAiInput, type AiCaller } from "./lead-sorter.ts";

// The 8 second limit is an owner requirement (the form must answer quickly); the sorter aborts
// this call through the signal and then treats the submission as a lead. No retries for the same reason.
export const callLovableAi: AiCaller = async (input, signal) => {
  const stream = await streamResponse(
    {
      model: "openai/gpt-6-astra",
      instructions: AI_SYSTEM_PROMPT,
      input: [{ role: "user", content: `Classify this submission. Return JSON.\n${buildAiInput(input)}` }],
      reasoning: { effort: "low" },
      text: {
        format: {
          type: "json_schema",
          name: "submission_category",
          strict: true,
          schema: {
            type: "object",
            additionalProperties: false,
            required: ["category", "confidence", "reason"],
            properties: {
              category: { type: "string", enum: ["lead", "vendor", "spam"] },
              confidence: { type: "number" },
              reason: { type: "string" },
            },
          },
        },
      },
    },
    { signal, maxRetries: 0 },
  );
  let text = "";
  for await (const event of stream) {
    if (event.type === "response.output_text.delta") text += event.delta;
  }
  return text;
};
