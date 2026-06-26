import { defineAgent } from "eve";

export default defineAgent({
  description:
    "Generates or refines a 5-goal action-oriented research plan for any given topic.",
  model: "anthropic/claude-sonnet-4.6",
});
