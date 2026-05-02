import { site } from "../site.config";

export function GET() {
  return new Response(
    `User-agent: *
Allow: /

Sitemap: ${new URL("/sitemap.xml", site.url).toString()}
`,
    {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
      },
    },
  );
}
