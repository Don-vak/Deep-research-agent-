import { defineChannel, POST, GET } from "eve/channels";

export default defineChannel({
  routes: [
    POST("/api/deep-search/eve/v1/session", async () => {
      return new Response(
        JSON.stringify({ id: crypto.randomUUID() }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      );
    }),
    POST("/api/deep-search/eve/v1/session/:sessionId", async (req) => {
      const { sessionId } = req.params;
      const body = await req.json();
      const message = body.message?.content?.[0]?.text || "";

      const encoder = new TextEncoder();
      const stream = new ReadableStream({
        start(controller) {
          controller.enqueue(encoder.encode(`data: ${JSON.stringify({ type: "text", text: `Processing: ${message}` })}\n\n`));
          controller.enqueue(encoder.encode(`data: ${JSON.stringify({ type: "final_report", report: `**Research Report**\n\nBased on your query: "${message}"\n\nThis is a simulated response. Connect a real LLM backend to get actual research results.` })}\n\n`));
          controller.close();
        },
      });

      return new Response(stream, {
        status: 200,
        headers: {
          "Content-Type": "text/event-stream",
          "Cache-Control": "no-cache",
          Connection: "keep-alive",
        },
      });
    }),
  ],
});
