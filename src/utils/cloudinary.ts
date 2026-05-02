export interface ImageTransformOptions {
  width?: number;
  height?: number;
  quality?: number;
}

export function getImageUrl(src: string, _options: ImageTransformOptions = {}) {
  return src;
}
