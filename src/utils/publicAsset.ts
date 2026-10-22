import type { CSSProperties } from "react";
import images from "../data/image-variants.json";
const publicUrl = import.meta.env.BASE_URL.replace(/\/$/, "");

export function publicAsset(path: string): string {
  return `${publicUrl}/${path.replace(/^\/+/, "")}`;
}

export function publicAssetUrl(path: string, maxWidth = 1600): string {
  const image = (images as Record<string, { variants: { path: string; width: number }[] }>)[path];
  return `url(${publicAsset(image?.variants.filter(variant => variant.width <= maxWidth).at(-1)?.path ?? path)})`;
}

export function heroBackground(path: string): CSSProperties {
  return { backgroundImage: publicAssetUrl(path), "--hero-mobile-image": publicAssetUrl(path, 960) } as CSSProperties;
}
