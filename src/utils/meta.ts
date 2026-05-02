import { site } from "../site.config";

interface MetaInput {
  title?: string;
  description?: string;
}

export function buildPageTitle(title?: string) {
  return title ? `${title} | ${site.name}` : site.name;
}

export function createMeta({ title, description }: MetaInput) {
  return {
    title: buildPageTitle(title),
    description: description ?? "",
    siteUrl: site.url,
  };
}
