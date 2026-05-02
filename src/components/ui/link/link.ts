export type LinkVariant = "plain" | "accent";

export function getLinkClass(variant: LinkVariant = "plain") {
  return variant === "accent" ? "text-link text-link--accent" : "text-link";
}
