/** note 等の RSS 2.0 を依存追加なしで軽量パース（item 単位） */

export type RssItem = {
  title: string;
  link: string;
  pubDate: string;
  description: string;
  thumbnailUrl?: string;
};

function stripCdata(s: string) {
  const t = s.trim();
  if (t.startsWith("<![CDATA[")) {
    return t.slice(9).replace(/\]\]>$/, "").trim();
  }
  return t.replace(/<[^>]+>/g, "").trim();
}

function firstTag(block: string, tag: string): string {
  const re = new RegExp(
    `<${tag}[^>]*>([\\s\\S]*?)</${tag}>`,
    "i",
  );
  const m = re.exec(block);
  return m ? stripCdata(m[1]) : "";
}

export function parseRssItems(xml: string, limit: number): RssItem[] {
  const items: RssItem[] = [];
  const itemRe = /<item>([\s\S]*?)<\/item>/gi;
  let m: RegExpExecArray | null;
  while ((m = itemRe.exec(xml)) !== null && items.length < limit) {
    const block = m[1];
    const title = firstTag(block, "title");
    const link = firstTag(block, "link");
    const pubDate = firstTag(block, "pubDate") || firstTag(block, "dc:date");
    let description =
      firstTag(block, "description") || firstTag(block, "content:encoded");
    if (description.length > 280) {
      description = description.slice(0, 277) + "…";
    }
    const thumb = block.match(
      /<media:thumbnail[^>]+url=["']([^"']+)["']/i,
    )?.[1];

    if (title && link) {
      items.push({
        title,
        link,
        pubDate,
        description,
        thumbnailUrl: thumb,
      });
    }
  }
  return items;
}
