import { Alkatra, Galada, Hind_Siliguri } from "next/font/google";

// Storefront fonts (DECISIONS D3, revised D19). Compared side by side in the browser:
// Tiro Bangla / Anek Bangla read like textbook print ("machine-like", Sifat). Alkatra has a
// brush, handmade feel for headings; Hind Siliguri is the warmest readable Bangla body face.
// Applied as CSS variables on the (store) layout wrapper so the admin does not preload them.

// Headings, both scripts. Variable (wght 400-700).
const alkatra = Alkatra({
    subsets: ["bengali", "latin"],
    variable: "--font-alkatra",
    display: "swap",
});

// Body, both scripts. Not variable: list the weights used.
const hindSiliguri = Hind_Siliguri({
    weight: ["400", "500", "600", "700"],
    subsets: ["bengali", "latin"],
    variable: "--font-hind-siliguri",
    display: "swap",
});

// Handwritten accents and stickers only. Not preloaded: never body text.
const galada = Galada({
    weight: "400",
    subsets: ["bengali"],
    variable: "--font-galada",
    display: "swap",
    preload: false,
});

export const storeFontVariables = [alkatra.variable, hindSiliguri.variable, galada.variable].join(" ");
