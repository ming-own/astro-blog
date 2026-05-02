import { getCollection, type CollectionEntry } from "astro:content";
import { site } from "../../../../site.config";
import { createOgSvg } from "../../../../utils/og";

interface Props {
  project: CollectionEntry<"projects">;
}

export async function getStaticPaths() {
  const projects = await getCollection("projects");

  return projects.map((project) => ({
    params: { lang: project.data.lang, slug: project.data.path },
    props: { project },
  }));
}

export async function GET({ props }: { props: Props }) {
  const { project } = props;
  const svg = createOgSvg({
    title: project.data.title,
    description: project.data.description,
    eyebrow: `${project.data.type} / ${project.data.statusLabel}`,
    siteName: site.name,
  });

  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
