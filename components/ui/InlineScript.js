"use client";

// Inline script that runs during HTML parse, before first paint (Next guide:
// node_modules/next/dist/docs/app/guides/preventing-flash-before-hydration.md).
// type flips to text/plain on the client so React does not warn about rendering <script>;
// suppressHydrationWarning covers that type mismatch.
export default function InlineScript({ html }) {
    return (
        <script
            type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
            suppressHydrationWarning
            dangerouslySetInnerHTML={{ __html: html }}
        />
    );
}
