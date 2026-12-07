"use client";

import { useState } from "react";
import Image from "next/image";
import PhotoComing from "@/components/store/PhotoComing";
import { imageSource } from "@/lib/images";

// Main image + thumbnails. Thumbnails only when there is more than one photo.
export default function Gallery({ images, alt, icon, badge }) {
    const [index, setIndex] = useState(0);
    const current = images[index];

    return (
        <div>
            <div className="relative aspect-square overflow-hidden rounded-[22px] bg-wheat">
                {current ? (
                    <Image
                        key={current}
                        {...imageSource(current, { width: 1200 })}
                        alt={alt}
                        fill
                        preload={index === 0}
                        sizes="(min-width: 1024px) 640px, 100vw"
                        className="object-cover"
                    />
                ) : (
                    <PhotoComing icon={icon} />
                )}
                {badge ? (
                    <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1 text-sm font-semibold shadow-sm">{badge}</span>
                ) : null}
            </div>
            {images.length > 1 ? (
                <ul className="mt-3 flex gap-3">
                    {images.map((src, i) => (
                        <li key={src}>
                            <button
                                type="button"
                                onClick={() => setIndex(i)}
                                aria-label={`ছবি ${i + 1}`}
                                aria-pressed={i === index}
                                className={`relative block h-20 w-20 overflow-hidden rounded-xl ring-2 transition ${i === index ? "ring-spinach" : "ring-transparent hover:ring-line-strong"}`}
                            >
                                <Image {...imageSource(src, { width: 200 })} alt="" fill sizes="80px" className="object-cover" />
                            </button>
                        </li>
                    ))}
                </ul>
            ) : null}
        </div>
    );
}
