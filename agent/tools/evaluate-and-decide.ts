import { defineTool } from "eve/tools";
import { z } from "zod";
import { MAX_RESEARCH_ITERATIONS } from "../lib/state.js";

const ResearchEvaluationSchema = z.object({
  grade: z.enum(["pass", "fail"]),
  comment: z.string(),
  follow_up_queries: z
    .array(z.object({ search_query: z.string() }))
    .nullable()
    .optional(),
});

export default defineTool({
  description:
    "Checks a research evaluation and decides whether to continue the research loop or proceed to report composition. Pass the research evaluation result as input.",
  inputSchema: z.object({
    evaluation: ResearchEvaluationSchema,
    iteration: z.number().describe("Current research iteration number"),
  }),
  async execute({ evaluation, iteration }) {
    if (evaluation.grade === "pass") {
      return {
        decision: "proceed",
        grade: "pass",
        reason: evaluation.comment || "Research quality meets the required standard.",
        iteration,
      };
    }

    if (iteration >= MAX_RESEARCH_ITERATIONS) {
      return {
        decision: "proceed",
        grade: "fail",
        reason: `Maximum iterations (${MAX_RESEARCH_ITERATIONS}) reached. Proceeding with current findings despite gaps.`,
        iteration,
        follow_up_queries: evaluation.follow_up_queries || [],
      };
    }

    return {
      decision: "continue",
      grade: "fail",
      reason: evaluation.comment || "Research needs improvement.",
      iteration,
      next_iteration: iteration + 1,
      follow_up_queries: evaluation.follow_up_queries || [],
    };
  },
});
