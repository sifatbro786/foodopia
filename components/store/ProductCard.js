import Image from "next/image";
import Link from "next/link";
import Placeholder from "@/components/ui/Placeholder";
import AddToCartButton from "@/components/store/AddToCartButton";
import PhotoComing from "@/components/store/PhotoComing";
import { formatTaka, storageLabel } from "@/lib/format";
import { imageSource } from "@/lib/images";
import { getDefaultVariant, getPrimaryImage } from "@/lib/product";

// Product card for grids. Pure (no hooks, no server-only imports), so it renders in
// Server Components and inside the client ProductShelf alike.
// "যোগ করুন" adds the default pack; pack choice lives on the product page.
export default function ProductCard({ product, sizes = "(min-width: 1280px) 280px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 50vw" }) {
    const href = `/product/${product.slug}`;
    const image = getPrimaryImage(product);
    const variant = getDefaultVariant(product);
    const multiplePacks = product.variants.length > 1;
    // "5 পিস · 3 রকম আটা": the pack, then how many options the product page offers.
    const optionCount = product.optionName ? product.variants.filter((v) => v.option).length : 0;
    const packText = (variant?.pack || variant?.label)?.bn;
    const price = formatTaka(variant?.price);
    const storage = storageLabel(product.storage);

    return (
        <article className="group flex h-full flex-col rounded-2xl bg-white p-2.5 ring-1 ring-line transition-shadow duration-200 hover:shadow-[0_14px_30px_-18px_rgb(28_36_29/0.45)] sm:p-3">
            <Link href={href} className="relative block aspect-square overflow-hidden rounded-xl bg-wheat" tabIndex={-1} aria-hidden="true">
                {image ? (
                    <Image
                        {...imageSource(image, { width: 700 })}
                        alt=""
                        fill
                        sizes={sizes}
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <PhotoComing icon={product.category?.icon} name={product.name.en} />
                )}
                {storage ? (
                    <span className="absolute top-2 left-2 rounded-full bg-white/95 px-2.5 py-0.5 text-[0.75rem] font-semibold text-ink shadow-sm">
                        {storage.bn}
                    </span>
                ) : null}
            </Link>

            <div className="flex flex-1 flex-col px-1 pt-3">
                <h3 className="font-display text-[1.0625rem] leading-snug sm:text-[1.1875rem]">
                    <Link href={href} className="hover:text-crimson">
                        {product.name.bn}
                    </Link>
                </h3>
                <p className="text-caption text-ink-soft">{product.name.en}</p>
                <p className="mt-1.5 text-caption text-ink-soft">
                    {packText ? packText : <Placeholder>প্যাক সাইজ</Placeholder>}
                    {optionCount > 1 ? ` · ${optionCount} রকম ${product.optionName.bn}` : ""}
                    {product.deliveryScope === "dhaka_only" ? " · শুধু ঢাকা" : product.deliveryScope === "nationwide" ? " · সারা দেশে" : ""}
                </p>

                <div className="mt-auto flex items-center justify-between gap-2 pt-3">
                    <p className="leading-none">
                        {price ? (
                            <>
                                <span className="num text-[1.25rem] text-crimson sm:text-[1.375rem]">{price}</span>
                                {multiplePacks ? <span className="ml-1 text-caption text-ink-soft">থেকে</span> : null}
                            </>
                        ) : (
                            <Placeholder>দাম</Placeholder>
                        )}
                    </p>
                    <AddToCartButton productId={product._id} variantId={variant?._id} productName={product.name.bn} />
                </div>
            </div>
        </article>
    );
}
