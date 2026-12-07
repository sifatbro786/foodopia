// Pure helpers over the product view shape. Safe in Server and Client Components
// (lib/data/* is server-only, these are not).

// Default pack shown on cards and preselected on the product page.
export function getDefaultVariant(product) {
    return product.variants.find((v) => v.isDefault) || product.variants[0] || null;
}

export function getPrimaryImage(product) {
    return product.images?.[0] || null;
}
