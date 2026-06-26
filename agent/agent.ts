import { defineAgent } from "eve";

export default defineAgent({
  model: "anthropic/claude-sonnet-4.6",
  description:
    "Orchestrates a multi-agent deep research workflow: plan, research, evaluate, iterate, and compose a final cited report.",
});
