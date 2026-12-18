/**
 * Image loader for the static GitHub Pages preview only (PAGES=1).
 * Static hosting has no image optimizer, so files are served as they are,
 * just prefixed with the sub-path the preview lives under.
 */
export default function pagesImageLoader({ src }: { src: string; width: number; quality?: number }) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return src.startsWith("/") ? `${base}${src}` : src;
}
