/* eslint-disable @next/next/no-img-element -- static export: photos are pre-built WebP at 800/1600 with srcset */

/** /media/<name>-<width>.webp for a client photo ("home-03.jpg") or a product slot ("prod-naphtha"). */
const media = (file: string, w: number) => `/media/${file.replace(/\.(jpe?g|png)$/i, "")}-${w}.webp`;

export function Photo({ file, alt = "", sizes, eager = false, className }: { file: string; alt?: string; sizes: string; eager?: boolean; className?: string }) {
  return (
    <img
      className={className}
      src={media(file, 1600)}
      srcSet={`${media(file, 800)} 800w, ${media(file, 1600)} 1600w`}
      sizes={sizes}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
    />
  );
}
