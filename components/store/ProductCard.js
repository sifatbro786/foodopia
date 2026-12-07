import Image from "next/image";
import Link from "next/link";
import Placeholder from "@/components/ui/Placeholder";
import Sticker from "@/components/ui/Sticker";
import Tag from "@/components/ui/Tag";
import AddToCartButton from "@/components/store/AddToCartButton";
import PhotoComing from "@/components/store/PhotoComing";
import { formatTaka, storageLabel } from "@/lib/format";
import { getDefaultVariant, getPrimaryImage } from "@/lib/product";
import { imageSource } from "@/lib/images";

// Product card for grids. Takes the product view shape from lib/data/products.
// Shows only facts the data has; unknown facts render as <Placeholder> so the client
// sees what is missing. "কার্টে যোগ" adds the default pack; pack choice lives on the product page.
export default function ProductCard({ product, sizes = "(min-width: 1024px) 280px, (min-width: 640px) 45vw, 92vw" }) {
    const href = `/product/${product.slug}`;
    const image = getPrimaryImage(product);
    const variant = getDefaultVariant(product);
    const price = formatTaka(variant?.price);
    const compareAt = formatTaka(variant?.compareAtPrice);
    const storage = storageLabel(product.storage);

    return (
        <article className="group flex h-full flex-col border border-line bg-paper">
            <Link href={href} className="relative block aspect-[4/3] overflow-hidden bg-paper-deep" tabIndex={-1} aria-hidden="true">
                {image ? (
                    <Image
                        {...imageSource(image, { width: 800 })}
                        alt=""
                        fill
                        sizes={sizes}
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                ) : (
                    <PhotoComing name={product.name.en} />
                )}
                {storage ? (
                    <span className="absolute top-3 left-3">
                        <Sticker tone="oat">{storage.bn}</Sticker>
                    </span>
                ) : null}
            </Link>

            <div className="flex flex-1 flex-col gap-3 p-4">
                <div>
                    {product.category ? (
                        <p className="text-caption tracking-wide text-ink-soft">{product.category.name.bn}</p>
                    ) : null}
                    <h3 className="mt-1 font-display text-[1.3125rem] leading-snug">
                        <Link href={href} className="hover:text-maroon">
                            {product.name.bn}
                        </Link>
                    </h3>
                    <p className="text-sm text-ink-soft">{product.name.en}</p>
                </div>

                <dl className="grid grid-cols-[auto_1fr] items-baseline gap-x-3 gap-y-1.5 text-sm">
                    <dt className="text-ink-soft">প্যাক</dt>
                    <dd>{variant?.label ? variant.label.bn : <Placeholder>প্যাক সাইজ</Placeholder>}</dd>
                    <dt className="text-ink-soft">ডেলিভারি</dt>
                    <dd>
                        {product.deliveryScope === "dhaka_only" ? (
                            <Tag tone="maroon">শুধু ঢাকা শহরে</Tag>
                        ) : product.deliveryScope === "nationwide" ? (
                            <Tag tone="leaf">সারা দেশে কুরিয়ার</Tag>
                        ) : (
                            <Placeholder>ডেলিভারি এলাকা</Placeholder>
                        )}
                    </dd>
                </dl>

                <div className="mt-auto flex items-end justify-between gap-3 border-t border-dashed border-line pt-3">
                    <p className="leading-none">
                        {price ? (
                            <>
                                <span className="font-display text-[1.5rem] text-maroon">{price}</span>
                                {compareAt ? (
                                    <s className="ml-2 text-sm text-ink-soft">{compareAt}</s>
                                ) : null}
                            </>
                        ) : (
                            <Placeholder>দাম</Placeholder>
                        )}
                    </p>
                    <AddToCartButton
                        productId={product._id}
                        variantId={variant?._id}
                        productName={product.name.bn}
                        className="shrink-0"
                    />
                </div>
            </div>
        </article>
    );
}
