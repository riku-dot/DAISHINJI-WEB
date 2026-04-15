import { NextResponse } from "next/server";
import { getNoteItems } from "@/lib/note";

export const revalidate = 3600;

export async function GET() {
  const { ok, items } = await getNoteItems(6);
  return NextResponse.json({
    ok,
    items,
  });
}
