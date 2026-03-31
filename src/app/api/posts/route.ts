import { NextResponse } from "next/server";
import { posts } from "@/lib/mock/data";

export async function GET() {
  await new Promise((resolve) => setTimeout(resolve, 450));
  return NextResponse.json(posts);
}
