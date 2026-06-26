import { defineTool } from "eve/tools";
import { z } from "zod";
import { searchWeb } from "../lib/search-data.js";

export default defineTool({
  description: "Search the web for information on a given query. Returns up to 5 results with title, URL, and snippet.",
  inputSchema: z.object({
    query: z.string().describe("The search query to look up"),
    count: z.number().optional().describe("Number of results to return (default 5, max 10)"),
  }),
  async execute({ query, count = 5 }) {
    const results = searchWeb(query, Math.min(count, 10));
    return {
      query,
      results_count: results.length,
      results: results.map((r, i) => ({
        position: i + 1,
        title: r.title,
        url: r.url,
        snippet: r.snippet,
      })),
    };
  },
});
