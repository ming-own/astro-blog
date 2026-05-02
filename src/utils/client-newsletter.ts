export function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function getNewsletterMessage(email: string) {
  return isValidEmail(email)
    ? "Thanks. The newsletter endpoint can be connected later."
    : "Please enter a valid email address.";
}
