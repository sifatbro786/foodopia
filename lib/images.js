// Props for next/image from a plain URL string (image fields stay plain strings).
//
// Unsplash URLs bypass the Next optimizer: Unsplash resizes on its own CDN (w / q / auto),
// and the optimizer's server-side fetch to images.unsplash.com timed out (504 after ~7 s)
// on the dev machine. Local and /uploads paths still go through the optimizer.
export function imageSource(src, { width = 800 } = {}) {
    if (typeof src === "string" && src.startsWith("https://images.unsplash.com/")) {
        const sep = src.includes("?") ? "&" : "?";
        return { src: `${src}${sep}w=${width}&q=75&auto=format&fit=crop`, unoptimized: true };
    }
    return { src, unoptimized: false };
}
