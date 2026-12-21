import type { NextRequest } from "next/server";
import { aiCrawlers } from "@/lib/crawlers";

const blockedAgent = new RegExp("\\b(?:" + aiCrawlers.join("|") + ")\\b", "i");

export function proxy(request: NextRequest) {
  // Crawlers must still be able to read the opt-out.
  if (request.nextUrl.pathname === "/robots.txt") return;
  if (blockedAgent.test(request.headers.get("user-agent") ?? "")) {
    return new Response("AI crawling is not permitted on viveknigam.co.in.", {
      status: 403,
      headers: { "Cache-Control": "private, no-store" },
    });
  }
}
