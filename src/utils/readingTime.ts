import { getPlainTextFromMarkdown } from "./plainTextFromMarkdown";

export interface ReadingTime {
  minutes: number;
  words: number;
  text: string;
}

export function getReadingTime(markdown = "", plainText = getPlainTextFromMarkdown(markdown)): ReadingTime {
  const cjkChars = plainText.match(/[\u4e00-\u9fff]/g)?.length ?? 0;
  const latinWords = plainText.replace(/[\u4e00-\u9fff]/g, " ").match(/[A-Za-z0-9]+(?:[-'][A-Za-z0-9]+)*/g)?.length ?? 0;
  const words = cjkChars + latinWords;
  const minutes = Math.max(1, Math.ceil(words / 320));

  return {
    minutes,
    words,
    text: `${minutes} min read`,
  };
}
