import { getCollection, type CollectionEntry } from "astro:content";
import { site, type Lang } from "../../../../site.config";
import { formatDate } from "../../../../utils/formatDate";
import { createOgSvg } from "../../../../utils/og";

interface Props {
  post: CollectionEntry<"blog">;
}

export async function getStaticPaths() {
  const posts = await getCollection("blog", ({ data }) => !data.draft);

  return posts.map((post) => ({
    params: { lang: post.data.lang, slug: post.data.path },
    props: { post },
  }));
}

export async function GET({ props }: { props: Props }) {
  const { post } = props;
  const eyebrow = `${post.data.category} / ${formatDate(post.data.pubDate, post.data.lang as Lang)}`;
  const svg = createOgSvg({
    title: post.data.title,
    description: post.data.description,
    eyebrow,
    siteName: site.name,
  });

  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
