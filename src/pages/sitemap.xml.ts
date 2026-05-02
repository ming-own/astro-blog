import { getCollection } from "astro:content";
import { site } from "../site.config";
import { getBlogSeriesHref, groupBlogEntriesBySeries } from "../utils/content";

function normalizePath(path: string) {
  if (path === "/") return "/";
  return path.endsWith("/") ? path : `${path}/`;
}

export async function GET() {
  const posts = await getCollection("blog", ({ data }) => !data.draft);
  const projects = await getCollection("projects");
  const legalDocs = await getCollection("legal");
  const zhSeries = groupBlogEntriesBySeries(posts.filter((post) => post.data.lang === "zh"));
  const enSeries = groupBlogEntriesBySeries(posts.filter((post) => post.data.lang === "en"));

  const staticRoutes = [
    "/",
    "/blog",
    "/blog/archive",
    "/blog/series",
    "/projects",
    "/about",
    "/resume",
    "/search",
    "/contact",
    "/newsletter",
    "/en",
    "/en/blog",
    "/en/blog/archive",
    "/en/blog/series",
    "/en/projects",
    "/en/about",
    "/en/resume",
    "/en/search",
    "/en/contact",
    "/en/newsletter",
  ];
  const dynamicRoutes = [
    ...posts.map((post) =>
      post.data.lang === "en" ? `/en/blog/${post.data.path}` : `/blog/${post.data.path}`,
    ),
    ...projects.map((project) =>
      project.data.lang === "en"
        ? `/en/projects/${project.data.path}`
        : `/projects/${project.data.path}`,
    ),
    ...legalDocs.map((doc) =>
      doc.data.lang === "en" ? `/en/legal/${doc.data.path}` : `/legal/${doc.data.path}`,
    ),
    ...zhSeries.map((series) => getBlogSeriesHref(series.key, "zh")),
    ...enSeries.map((series) => getBlogSeriesHref(series.key, "en")),
  ];

  const urls = [...staticRoutes, ...dynamicRoutes]
    .map((path) => `<url><loc>${new URL(normalizePath(path), site.url).toString()}</loc></url>`)
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}
