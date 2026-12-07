/** @type {import('next').NextConfig} */
const nextConfig = {
    /* config options here */
    cacheComponents: true,
    partialPrefetching: true,
    reactCompiler: true,
    images: {
        // Only our own image folders go through the optimizer. /uploads is for
        // admin uploads served from UPLOAD_DIR (Phase 5).
        localPatterns: [
            { pathname: "/images/**", search: "" },
            { pathname: "/uploads/**", search: "" },
        ],
        // Unsplash is the only remote image host. Used for ingredient / mood shots only,
        // every URL is logged in docs/ASSETS.md. Admin uploads (Phase 5) are local paths.
        remotePatterns: [
            {
                protocol: "https",
                hostname: "images.unsplash.com",
                pathname: "/photo-**",
            },
        ],
    },
    turbopack: {
        rules: {
            "*.css": {
                loaders: ["@tailwindcss/turbopack"],
                as: "*.css",
            },
        },
    },
};

export default nextConfig;
