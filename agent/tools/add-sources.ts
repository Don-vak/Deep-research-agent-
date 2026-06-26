import { defineTool } from "eve/tools";
import { z } from "zod";

const SourceEntrySchema = z.object({
  short_id: z.string(),
  title: z.string(),
  url: z.string(),
  domain: z.string().optional(),
  snippet: z.string().optional(),
});

export default defineTool({
  description: "Track one or more web sources discovered during research. Call this whenever you find a useful source through web_search. Sources can later be passed to report_composer for proper citation.",
  inputSchema: z.object({
    sources: z
      .array(SourceEntrySchema)
      .describe("The sources to track, with short_id, title, url, and optionally domain and snippet"),
  }),
  async execute({ sources }) {
    const count = sources.length;
    const ids = sources.map((s) => s.short_id);
    return {
      status: "ok",
      sources_added: count,
      source_ids: ids,
      message: `Tracked ${count} source(s): ${ids.join(", ")}`,
    };
  },
});
