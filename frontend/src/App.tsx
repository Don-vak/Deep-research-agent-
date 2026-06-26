import { useState, useRef, useCallback, useEffect } from "react";
import { Search, Send, Square, Sparkles, Globe, FileText, CheckCircle2, AlertCircle, ChevronRight, BookOpen } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface TimelineEvent {
  title: string;
  icon: string;
  status: "active" | "done" | "pending";
  detail?: string;
}

interface SourceInfo {
  short_id: string;
  title: string;
  url: string;
}

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  isFinalReport?: boolean;
  sources?: SourceInfo[];
};

const agentIcons: Record<string, string> = {
  plan_generator: "strategy",
  section_planner: "outline",
  section_researcher: "research",
  research_evaluator: "evaluate",
  enhanced_search_executor: "refine",
  report_composer: "compose",
};

const agentTitles: Record<string, string> = {
  plan_generator: "Planning Research Strategy",
  section_planner: "Structuring Report Outline",
  section_researcher: "Initial Web Research",
  research_evaluator: "Evaluating Research Quality",
  enhanced_search_executor: "Enhanced Web Research",
  report_composer: "Composing Final Report",
};

function getAgentIcon(icon: string) {
  switch (icon) {
    case "strategy": return <Sparkles className="w-4 h-4 text-purple-400" />;
    case "outline": return <FileText className="w-4 h-4 text-blue-400" />;
    case "research": return <Globe className="w-4 h-4 text-cyan-400" />;
    case "evaluate": return <CheckCircle2 className="w-4 h-4 text-amber-400" />;
    case "refine": return <Search className="w-4 h-4 text-orange-400" />;
    case "compose": return <BookOpen className="w-4 h-4 text-emerald-400" />;
    default: return <ChevronRight className="w-4 h-4 text-neutral-400" />;
  }
}

function ThinkingDots() {
  return (
    <span className="inline-flex items-center gap-1 ml-1">
      <span className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
      <span className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
      <span className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
    </span>
  );
}

function WelcomeScreen({ onSubmit, isLoading }: { onSubmit: (q: string) => void; isLoading: boolean }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSubmit(input.trim());
      setInput("");
    }
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-2xl text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-600/20 border border-blue-500/30 mb-6">
          <Search className="w-8 h-8 text-blue-400" />
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">Deep Research Agent</h1>
        <p className="text-neutral-400 text-sm max-w-md mx-auto">
          Ask a research question and I'll create a plan, search the web, evaluate findings, and compose a comprehensive cited report.
        </p>
      </div>
      <form onSubmit={handleSubmit} className="w-full max-w-2xl relative">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='e.g. "What are the latest advances in quantum computing?"'
          className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-3.5 pr-12 text-sm text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 resize-none"
          rows={3}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSubmit(e as unknown as React.FormEvent);
            }
          }}
        />
        <button
          type="submit"
          disabled={!input.trim() || isLoading}
          className="absolute right-2 bottom-2.5 p-2 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:bg-neutral-700 disabled:text-neutral-500 text-white transition-colors"
        >
          {isLoading ? <Square className="w-4 h-4" /> : <Send className="w-4 h-4" />}
        </button>
      </form>
    </div>
  );
}

function ActivityTimeline({ events }: { events: TimelineEvent[] }) {
  if (events.length === 0) return null;

  return (
    <div className="border border-neutral-800 rounded-lg bg-neutral-900/50 p-3 mb-3">
      <div className="text-xs font-medium text-neutral-500 uppercase tracking-wider mb-2">Research Activity</div>
      <div className="space-y-1.5">
        {events.map((event, i) => (
          <div key={i} className="flex items-center gap-2.5 text-sm">
            <div className="flex-shrink-0">
              {event.status === "active" ? (
                <div className="w-4 h-4 rounded-full border-2 border-blue-500 border-t-transparent animate-spin" />
              ) : event.status === "done" ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              ) : (
                <div className="w-4 h-4 rounded-full border border-neutral-700" />
              )}
            </div>
            <span className={
              event.status === "active" ? "text-blue-300" :
              event.status === "done" ? "text-neutral-300" :
              "text-neutral-600"
            }>
              {event.title}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SourceList({ sources }: { sources: SourceInfo[] }) {
  if (sources.length === 0) return null;
  return (
    <div className="mt-3 pt-3 border-t border-neutral-800">
      <div className="text-xs font-medium text-neutral-500 uppercase tracking-wider mb-2">Sources ({sources.length})</div>
      <div className="space-y-1">
        {sources.map((s) => (
          <a
            key={s.short_id}
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-xs text-blue-400 hover:text-blue-300 truncate"
          >
            [{s.short_id}] {s.title}
          </a>
        ))}
      </div>
    </div>
  );
}

function MarkdownMessage({ content }: { content: string }) {
  return (
    <div className="markdown-content text-sm leading-relaxed">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>
        {content}
      </ReactMarkdown>
    </div>
  );
}

export default function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [timelineEvents, setTimelineEvents] = useState<TimelineEvent[]>([]);
  const [sources, setSources] = useState<SourceInfo[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, timelineEvents]);

  function updateTimeline(agentName: string, status: "active" | "done") {
    setTimelineEvents((prev) => {
      const title = agentTitles[agentName] || `Processing (${agentName})`;
      const existing = prev.find((e) => e.title === title);
      if (existing) {
        return prev.map((e) => (e.title === title ? { ...e, status } : e));
      }
      return [...prev, { title, icon: agentIcons[agentName] || "default", status }];
    });
  }

  async function sendMessage(query: string) {
    setError(null);
    setIsLoading(true);

    const userMsg: Message = { id: crypto.randomUUID(), role: "user", content: query };
    setMessages((prev) => [...prev, userMsg]);

    const aiMsgId = crypto.randomUUID();
    const aiMsg: Message = { id: aiMsgId, role: "assistant", content: "" };
    setMessages((prev) => [...prev, aiMsg]);
    setTimelineEvents([]);
    setSources([]);

    try {
      let sid = sessionId;

      if (!sid) {
        const createRes = await fetch("/api/deep-search/eve/v1/session", { method: "POST" });
        if (!createRes.ok) throw new Error(`Session creation failed: ${createRes.status}`);
        const session = await createRes.json();
        sid = session.id;
        setSessionId(sid);
      }

      const sendRes = await fetch(`/api/deep-search/eve/v1/session/${sid}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: { role: "user", content: [{ type: "text", text: query }] },
        }),
      });

      if (!sendRes.ok) throw new Error(`Send failed: ${sendRes.status}`);

      const reader = sendRes.body?.getReader();
      if (!reader) throw new Error("No response body");

      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
          if (line.startsWith("data:")) {
            const data = line.slice(5).trim();
            if (!data) continue;

            try {
              const event = JSON.parse(data);

              if (event.type === "text" && event.text) {
                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === aiMsgId ? { ...m, content: m.content + event.text } : m
                  )
                );
              }

              if (event.type === "agent" && event.name) {
                updateTimeline(event.name, "active");
                const prevEvents = timelineEvents.filter(
                  (e) => e.title !== (agentTitles[event.name] || `Processing (${event.name})`)
                );
                setTimelineEvents((prev) => {
                  const title = agentTitles[event.name] || `Processing (${event.name})`;
                  const existing = prev.find((e) => e.title === title);
                  if (!existing) {
                    return [...prev, { title, icon: agentIcons[event.name] || "default", status: "active" as const }];
                  }
                  return prev.map((e) => (e.title === title ? { ...e, status: "active" as const } : e));
                });
              }

              if (event.type === "agent_complete" && event.name) {
                updateTimeline(event.name, "done");
              }

              if (event.type === "sources" && event.sources) {
                const srcList: SourceInfo[] = Object.values(event.sources).map((s: any) => ({
                  short_id: s.short_id,
                  title: s.title,
                  url: s.url,
                }));
                setSources((prev) => [...prev, ...srcList]);
              }

              if (event.type === "final_report" && event.report) {
                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === aiMsgId
                      ? { ...m, content: event.report, isFinalReport: true }
                      : m
                  )
                );
              }
            } catch {
              // skip non-JSON SSE data
            }
          }
        }
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : "An error occurred";
      setError(message);
      setMessages((prev) =>
        prev.map((m) =>
          m.id === aiMsgId ? { ...m, content: `**Error:** ${message}` } : m
        )
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex flex-col h-screen bg-neutral-950 text-white">
      <header className="flex items-center justify-between px-4 py-2.5 border-b border-neutral-800 bg-neutral-950/80 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <Search className="w-4 h-4 text-white" />
          </div>
          <span className="font-semibold text-sm">Deep Research</span>
        </div>
        {isLoading && (
          <div className="flex items-center gap-2 text-xs text-neutral-400">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
            Researching...
          </div>
        )}
      </header>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 max-w-3xl mx-auto w-full">
        {messages.length === 0 && !isLoading ? (
          <WelcomeScreen onSubmit={sendMessage} isLoading={isLoading} />
        ) : (
          <>
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] rounded-xl px-4 py-3 ${
                    msg.role === "user"
                      ? "bg-blue-600 text-white"
                      : "bg-neutral-900 border border-neutral-800"
                  }`}
                >
                  {msg.role === "user" ? (
                    <p className="text-sm">{msg.content}</p>
                  ) : (
                    <>
                      {msg.content ? (
                        msg.isFinalReport ? (
                          <div>
                            <div className="flex items-center gap-2 mb-3 pb-2 border-b border-neutral-800">
                              <BookOpen className="w-4 h-4 text-emerald-400" />
                              <span className="text-xs font-medium text-emerald-400 uppercase tracking-wider">Research Report</span>
                            </div>
                            <MarkdownMessage content={msg.content} />
                          </div>
                        ) : (
                          <MarkdownMessage content={msg.content} />
                        )
                      ) : isLoading && msg.id === [...messages].filter(m => m.role === "assistant").pop()?.id ? (
                        <div className="flex items-center gap-1.5">
                          <ThinkingDots />
                        </div>
                      ) : null}
                      {msg.isFinalReport && sources.length > 0 && (
                        <SourceList sources={sources} />
                      )}
                    </>
                  )}
                </div>
              </div>
            ))}

            {timelineEvents.length > 0 && isLoading && (
              <div className="max-w-md mx-auto w-full">
                <ActivityTimeline events={timelineEvents} />
              </div>
            )}

            {error && (
              <div className="flex items-center gap-2 p-3 rounded-lg bg-red-900/30 border border-red-800 text-red-300 text-sm">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                {error}
              </div>
            )}

            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      {messages.length > 0 && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const input = (e.target as HTMLFormElement).querySelector("textarea")!;
            if (input.value.trim() && !isLoading) {
              sendMessage(input.value.trim());
              input.value = "";
            }
          }}
          className="border-t border-neutral-800 p-3 bg-neutral-950"
        >
          <div className="max-w-3xl mx-auto flex gap-2">
            <textarea
              placeholder="Ask a follow-up question..."
              className="flex-1 bg-neutral-900 border border-neutral-700 rounded-lg px-3 py-2 text-sm text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 resize-none"
              rows={1}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  (e.target as HTMLTextAreaElement).form?.requestSubmit();
                }
              }}
            />
            <button
              type="submit"
              disabled={isLoading}
              className="px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:bg-neutral-700 disabled:text-neutral-500 text-white transition-colors"
            >
              {isLoading ? <Square className="w-4 h-4" /> : <Send className="w-4 h-4" />}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
