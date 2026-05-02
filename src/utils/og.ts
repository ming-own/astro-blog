export interface OgImageOptions {
  title: string;
  description: string;
  eyebrow: string;
  siteName: string;
}

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getVisualLength(value: string) {
  return [...value].reduce((length, char) => length + (/[\u4e00-\u9fff]/.test(char) ? 2 : 1), 0);
}

function wrapText(value: string, maxLength: number, maxLines: number) {
  const words = value.includes(" ") ? value.split(/\s+/) : [...value];
  const lines: string[] = [];
  let current = "";

  words.forEach((word) => {
    const separator = value.includes(" ") && current ? " " : "";
    const next = `${current}${separator}${word}`;

    if (getVisualLength(next) > maxLength && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  });

  if (current) lines.push(current);

  if (lines.length > maxLines) {
    const visible = lines.slice(0, maxLines);
    visible[maxLines - 1] = `${visible[maxLines - 1].replace(/[.,;:，。；：、\s]+$/, "")}...`;
    return visible;
  }

  return lines;
}

export function createOgSvg({ title, description, eyebrow, siteName }: OgImageOptions) {
  const titleLines = wrapText(title, 24, 3);
  const descriptionLines = wrapText(description, 58, 2);

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" role="img" aria-label="${escapeXml(title)}">
  <defs>
    <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0%" stop-color="#0a0a0a"/>
      <stop offset="58%" stop-color="#171717"/>
      <stop offset="100%" stop-color="#1d4ed8"/>
    </linearGradient>
    <radialGradient id="accent" cx="75%" cy="20%" r="70%">
      <stop offset="0%" stop-color="#facc15" stop-opacity="0.48"/>
      <stop offset="45%" stop-color="#2563eb" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#2563eb" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#accent)"/>
  <path d="M0 470 C210 410 330 535 560 482 C760 436 880 310 1200 355 L1200 630 L0 630 Z" fill="#ffffff" opacity="0.08"/>
  <rect x="72" y="72" width="1056" height="486" rx="30" fill="#ffffff" fill-opacity="0.07" stroke="#ffffff" stroke-opacity="0.18"/>
  <text x="108" y="132" fill="#facc15" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="30" font-weight="800" letter-spacing="3">${escapeXml(eyebrow)}</text>
  ${titleLines
    .map(
      (line, index) =>
        `<text x="108" y="${226 + index * 72}" fill="#ffffff" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="58" font-weight="850">${escapeXml(line)}</text>`,
    )
    .join("")}
  ${descriptionLines
    .map(
      (line, index) =>
        `<text x="108" y="${452 + index * 42}" fill="#d4d4d4" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="30" font-weight="500">${escapeXml(line)}</text>`,
    )
    .join("")}
  <text x="108" y="530" fill="#ffffff" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="28" font-weight="800">${escapeXml(siteName)}</text>
  <text x="1020" y="530" fill="#facc15" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="28" font-weight="800" text-anchor="end">ASTRO</text>
</svg>`;
}
