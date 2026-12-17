type PictureProps = Omit<React.ComponentProps<"img">, "src" | "srcSet" | "alt"> & {
  alt: string;
  /** File path without its extension. Each image is exported as .avif and .webp, with an optional "-s" version for small screens. */
  name: string;
  /** Pixel widths of the small and full files, when both exist. */
  widths?: [small: number, full: number];
  children?: React.ReactNode;
};

/** The images are already compressed and sized by hand, so they are served as they are instead of through the image optimizer. */
export function Picture({ name, widths, sizes, alt, children, ...img }: PictureProps) {
  const srcSet = (type: "avif" | "webp") =>
    widths ? `${name}-s.${type} ${widths[0]}w, ${name}.${type} ${widths[1]}w` : `${name}.${type}`;

  return (
    <picture>
      {children}
      <source type="image/avif" srcSet={srcSet("avif")} sizes={sizes} />
      <img {...img} src={`${name}.webp`} srcSet={widths && srcSet("webp")} sizes={sizes} alt={alt} />
    </picture>
  );
}
