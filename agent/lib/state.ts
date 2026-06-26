export const STATE_KEYS = {
  RESEARCH_PLAN: "research_plan",
  REPORT_SECTIONS: "report_sections",
  RESEARCH_FINDINGS: "research_findings",
  RESEARCH_EVALUATION: "research_evaluation",
  RESEARCH_ITERATION: "research_iteration",
  URL_TO_SHORT_ID: "url_to_short_id",
  SOURCES: "sources",
  FINAL_CITED_REPORT: "final_cited_report",
  FINAL_REPORT_WITH_CITATIONS: "final_report_with_citations",
  APPROVED_PLAN: "approved_plan",
  PLAN_APPROVED: "plan_approved",
} as const;

export const MAX_RESEARCH_ITERATIONS = 5;

export interface SourceInfo {
  short_id: string;
  title: string;
  url: string;
  domain: string;
  supported_claims: { text_segment: string; confidence: number }[];
}

export interface ResearchEvaluation {
  grade: "pass" | "fail";
  comment: string;
  follow_up_queries?: { search_query: string }[];
}
