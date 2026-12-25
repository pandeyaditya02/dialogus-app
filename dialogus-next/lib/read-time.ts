/**
 * Estimate reading time from Sanity Portable Text blocks (at ~200 words/min).
 */
export function calculateReadTime(body: unknown[] = []): string {
  if (!Array.isArray(body) || body.length === 0) {
    return "1 min read";
  }

  let wordCount = 0;
  for (const block of body) {
    if (
      block &&
      typeof block === "object" &&
      "children" in block &&
      Array.isArray((block as { children?: unknown[] }).children)
    ) {
      for (const child of (block as { children: Array<{ text?: string }> }).children) {
        if (typeof child?.text === "string") {
          const trimmed = child.text.trim();
          if (trimmed) {
            wordCount += trimmed.split(/\s+/).length;
          }
        }
      }
    }
  }

  const minutes = Math.max(1, Math.ceil(wordCount / 200));
  return `${minutes} min read`;
}
