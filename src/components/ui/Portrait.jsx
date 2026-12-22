import { cn } from "../../lib/cn";

/**
 * A photograph cropped to 4:5 by CSS, so the original file in public/asset
 * stays untouched. `position` says which part survives the crop:
 * "50% 0%" keeps the top (faces), "50% 50%" keeps the centre.
 */
export function Portrait({ src, alt, position = "50% 50%", className }) {
  return (
    <img
      src={src}
      alt={alt}
      width="800"
      height="1000"
      decoding="async"
      draggable="false"
      className={cn("block w-full h-auto aspect-[4/5] object-cover", className)}
      style={{ objectPosition: position }}
    />
  );
}
