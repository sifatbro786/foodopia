"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import InlineScript from "@/components/ui/InlineScript";
import { SITE } from "@/lib/config/site";
import styles from "./StoreIntro.module.css";

const SEEN_KEY = "foodopia.intro.v1";

// Runs before first paint on a hard load. Plays once per tab session; off for reduced motion or
// when sessionStorage is blocked. Result lives on <html data-intro>, so a returning page never
// flashes the overlay (root layout has suppressHydrationWarning on <html>).
const GATE = `try{var d=document.documentElement;if(sessionStorage.getItem("${SEEN_KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches){d.dataset.intro="off"}else{sessionStorage.setItem("${SEEN_KEY}","1");d.dataset.intro="on"}}catch(e){document.documentElement.dataset.intro="off"}`;

const noopSubscribe = () => () => {};
// Soft navigation into the store (e.g. from an /offer page) never ran the gate: treat as off.
const readGate = () => document.documentElement.dataset.intro || "off";
const serverGate = () => "on";

const SPOTS = [
    { cx: 104, cy: 97, r: 3.2, d: "1.45s" },
    { cx: 141, cy: 104, r: 2.4, d: "1.52s" },
    { cx: 162, cy: 95, r: 3.4, d: "1.58s" },
    { cx: 122, cy: 107, r: 1.9, d: "1.64s" },
    { cx: 151, cy: 99, r: 1.6, d: "1.7s" },
    { cx: 92, cy: 104, r: 1.5, d: "1.75s" },
];

const STEAM = [
    { d: "M112 74c-6-7 6-11 0-18s6-11 0-18", delay: "1.75s" },
    { d: "M130 70c-6-7 6-11 0-18s6-11 0-18", delay: "1.85s" },
    { d: "M148 74c-6-7 6-11 0-18s6-11 0-18", delay: "1.95s" },
];

export default function StoreIntro() {
    const gate = useSyncExternalStore(noopSubscribe, readGate, serverGate);
    const [state, setState] = useState("play");
    const active = gate === "on" && state !== "done";

    useEffect(() => {
        if (!active) return undefined;
        const onKey = (e) => {
            if (e.key === "Escape") setState("skip");
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [active]);

    function finish(e) {
        if (e.target !== e.currentTarget) return;
        // Later soft navigations back into the store must not replay it.
        document.documentElement.dataset.intro = "off";
        setState("done");
    }

    return (
        <>
            <InlineScript html={GATE} />
            {active ? (
                <div className={`${styles.root} site-chrome`} data-state={state} aria-hidden="true">
                    <div className={styles.back} onAnimationEnd={finish} />
                    <div className={styles.panel} onClick={() => setState("skip")}>
                        <div className={styles.stage}>
                            <svg className={styles.scene} viewBox="0 0 260 150" fill="none" aria-hidden="true">
                                <ellipse cx="130" cy="114" rx="108" ry="26" fill="#d9b97e" />
                                <ellipse cx="130" cy="108" rx="108" ry="26" fill="#ead3a6" />
                                <g className={styles.dust} fill="#ffffff">
                                    <circle cx="62" cy="104" r="2" />
                                    <circle cx="74" cy="114" r="1.4" />
                                    <circle cx="190" cy="112" r="1.8" />
                                    <circle cx="203" cy="102" r="1.3" />
                                    <circle cx="176" cy="121" r="1.2" />
                                </g>
                                <ellipse className={styles.dough} cx="130" cy="101" rx="78" ry="21" stroke="#d9a866" strokeWidth="1.5" />
                                {SPOTS.map((s) => (
                                    <circle key={s.cx} className={styles.spot} style={{ "--d": s.d }} cx={s.cx} cy={s.cy} r={s.r} fill="#b8732f" />
                                ))}
                                {STEAM.map((s) => (
                                    <path key={s.delay} className={styles.steam} style={{ "--d": s.delay }} d={s.d} pathLength="1" stroke="#c9b89a" strokeWidth="2.6" strokeLinecap="round" />
                                ))}
                                <g className={styles.pin}>
                                    <rect x="48" y="80" width="26" height="11" rx="5.5" fill="#b4681f" />
                                    <rect x="186" y="80" width="26" height="11" rx="5.5" fill="#b4681f" />
                                    <rect x="70" y="75" width="120" height="21" rx="10.5" fill="#e3a04b" />
                                    <rect x="80" y="79" width="56" height="4" rx="2" fill="#f7d9a8" />
                                </g>
                            </svg>
                            <p className={`${styles.word} font-display text-[2.75rem] leading-none text-crimson sm:text-[3.5rem]`}>
                                {[...SITE.name].map((ch, i) => (
                                    <span key={i} className={styles.letter} style={{ "--d": `${1.5 + i * 0.045}s` }}>
                                        {ch}
                                    </span>
                                ))}
                            </p>
                            <p className={`${styles.tag} text-subheading text-ink-soft`}>{SITE.tagline.bn}</p>
                        </div>
                        <button type="button" tabIndex={-1} className={`${styles.skip} rounded-full border border-line-strong px-4 py-1.5 text-caption font-semibold text-ink-soft`}>
                            স্কিপ
                        </button>
                    </div>
                </div>
            ) : null}
        </>
    );
}
