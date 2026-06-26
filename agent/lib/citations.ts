import { SourceInfo } from "./state.js";

let idCounter = 1;

export function resetIdCounter(): void {
  idCounter = 1;
}

export function getNextShortId(): string {
  const id = `src-${idCounter}`;
  idCounter++;
  return id;
}

export function assignSourceId(
  sources: Record<string, SourceInfo>,
  urlToShortId: Record<string, string>,
  url: string,
  title: string,
  domain: string,
): { shortId: string; sources: Record<string, SourceInfo>; urlToShortId: Record<string, string> } {
  if (url in urlToShortId) {
    return { shortId: urlToShortId[url], sources, urlToShortId };
  }

  const shortId = getNextShortId();
  urlToShortId[url] = shortId;
  sources[shortId] = {
    short_id: shortId,
    title,
    url,
    domain,
    supported_claims: [],
  };

  return { shortId, sources, urlToShortId };
}

export function addClaim(
  source: SourceInfo,
  textSegment: string,
  confidence: number = 0.5,
): SourceInfo {
  return {
    ...source,
    supported_claims: [
      ...source.supported_claims,
      { text_segment: textSegment, confidence },
    ],
  };
}

export function renderSourcesMarkdown(sources: Record<string, SourceInfo>): string {
  return Object.values(sources)
    .map((s) => `- [${s.title}](${s.url})`)
    .join("\n");
}
