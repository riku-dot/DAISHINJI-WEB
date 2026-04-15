import { AccessSection } from "@/components/AccessSection";
import { GreetingSection } from "@/components/GreetingSection";
import { Hero } from "@/components/Hero";
import { HozaSection } from "@/components/HozaSection";
import type { NewsEntry } from "@/components/NewsSection";
import { NewsSection } from "@/components/NewsSection";
import { NoteSection } from "@/components/NoteSection";
import newsData from "@/data/news.json";
import { getNoteItems } from "@/lib/note";

export default async function Home() {
  const note = await getNoteItems(6);

  return (
    <>
      <Hero />
      <NewsSection items={newsData as NewsEntry[]} />
      <GreetingSection />
      <HozaSection />
      <NoteSection items={note.items} ok={note.ok} />
      <AccessSection />
    </>
  );
}
