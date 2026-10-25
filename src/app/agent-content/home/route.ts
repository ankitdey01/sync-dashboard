import { HOME_MARKDOWN } from "@/lib/agent-content";

export function GET() {
  return new Response(HOME_MARKDOWN, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
    },
  });
}
