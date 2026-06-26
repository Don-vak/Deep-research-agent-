import { defineAgent } from "eve";

export default defineAgent({
  description:
    "Critically evaluates research findings and generates follow-up queries if quality standards are not met.",
  model: "anthropic/claude-sonnet-4.6",
});
