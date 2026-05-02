export type ButtonVariant = "default" | "dark" | "ghost";

export function getButtonClass(variant: ButtonVariant = "default") {
  return ["button", variant !== "default" ? `button--${variant}` : ""].filter(Boolean).join(" ");
}
