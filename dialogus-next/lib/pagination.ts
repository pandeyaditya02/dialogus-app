import { notFound } from "next/navigation";

/**
 * Parses the [page] segment of /videos/page/N, /shorts/page/N and
 * /insights/page/N. Only canonical integers >= 2 are accepted: page 1 lives
 * at the base route, and anything else (e.g. "abc", "01", "1") is a 404 so
 * bots can't create endless cache entries.
 */
export function parsePageParam(raw: string): number {
  if (!/^[1-9]\d{0,3}$/.test(raw)) notFound();
  const page = Number(raw);
  if (page < 2) notFound();
  return page;
}
