import { NOT_FOUND_MARKDOWN } from "@/lib/agent-content";

export function GET() {
  return new Response(NOT_FOUND_MARKDOWN, {
    status: 404,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
    },
  });
}
