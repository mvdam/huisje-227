import type { ImgHTMLAttributes } from "react";
import variants from "../data/image-variants.json";
import { publicAsset } from "../utils/publicAsset";

type Variant = { width: number; height: number; variants: { width: number; path: string }[] };
const images: Record<string, Variant> = variants;

export default function OptimizedImage({ src = "", loading = "lazy", sizes = "(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 600px", ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  const base = import.meta.env.BASE_URL;
  const image = images[src.startsWith(base) ? src.slice(base.length) : src];
  return <img src={src}
    {...(image ? { width: image.width, height: image.height,
      srcSet: image.variants.map((variant) => `${publicAsset(variant.path)} ${variant.width}w`).join(", "), sizes,
    } : {})}
    loading={loading} decoding="async" {...props} />;
}
