import { defineAgent } from "eve";

export default defineAgent({
  description:
    "Transforms research data and a markdown outline into a polished, professional, and meticulously cited research report.",
  model: "anthropic/claude-sonnet-4.6",
});
