import { defineAgent } from "eve";

export default defineAgent({
  description:
    "Breaks down the research plan into a structured markdown outline of 4-6 report sections.",
  model: "anthropic/claude-sonnet-4.6",
});
