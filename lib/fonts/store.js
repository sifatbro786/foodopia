import { Anek_Bangla, Galada, Tiro_Bangla, Young_Serif } from "next/font/google";

// Storefront fonts (DECISIONS D3). All verified in next/font's Google font data.
// Applied as CSS variables on the (store) layout wrapper, so the future admin
// route group does not preload them.

// Latin display. Has no Bengali glyphs: Bangla text in the same element falls
// through to Tiro Bangla via the font-display stack in globals.css.
const youngSerif = Young_Serif({
    weight: "400",
    subsets: ["latin"],
    variable: "--font-young-serif",
    display: "swap",
});

const tiroBangla = Tiro_Bangla({
    weight: "400",
    subsets: ["bengali"],
    variable: "--font-tiro-bangla",
    display: "swap",
});

// Body for both scripts. Variable font (wght 100-800).
const anekBangla = Anek_Bangla({
    subsets: ["bengali", "latin"],
    variable: "--font-anek-bangla",
    display: "swap",
});

// Handwritten accents and stickers only. Not preloaded: it is never above-the-fold body text.
const galada = Galada({
    weight: "400",
    subsets: ["bengali"],
    variable: "--font-galada",
    display: "swap",
    preload: false,
});

export const storeFontVariables = [
    youngSerif.variable,
    tiroBangla.variable,
    anekBangla.variable,
    galada.variable,
].join(" ");
