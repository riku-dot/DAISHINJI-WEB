import { parseRssItems, type RssItem } from "@/lib/parse-rss";

const REVALIDATE_SEC = 3600;

export async function getNoteItems(limit = 6): Promise<{
  ok: boolean;
  items: RssItem[];
}> {
  const url = process.env.NOTE_RSS_URL;
  if (!url?.trim()) {
    return { ok: false, items: [] };
  }
  try {
    const res = await fetch(url, { next: { revalidate: REVALIDATE_SEC } });
    if (!res.ok) return { ok: false, items: [] };
    const xml = await res.text();
    return { ok: true, items: parseRssItems(xml, limit) };
  } catch {
    return { ok: false, items: [] };
  }
}
