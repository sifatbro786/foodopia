// Mock categories, shaped like future Category documents (flat, no parent).
// `icon` is a key into components/ui/FoodIcons CATEGORY_ICONS (admin picks from that list later).
// Only lib/data/* may import this file.

export const categories = [
    {
        _id: "6750c0000000000000000001",
        slug: "bread",
        name: { bn: "পাউরুটি", en: "Bread" },
        icon: "bread",
        image: "/images/products/bread-mixed-sliced.jpg",
        sortOrder: 1,
        isActive: true,
    },
    {
        _id: "6750c0000000000000000002",
        slug: "roti",
        name: { bn: "রুটি", en: "Flatbread" },
        icon: "roti",
        image: "/images/products/roti-spinach.jpg",
        sortOrder: 2,
        isActive: true,
    },
    {
        _id: "6750c0000000000000000003",
        slug: "cookies",
        name: { bn: "কুকিজ", en: "Cookies" },
        icon: "cookie",
        image: "/images/products/oat-cookies-01.jpg",
        sortOrder: 3,
        isActive: true,
    },
    {
        _id: "6750c0000000000000000004",
        slug: "kebab",
        name: { bn: "কাবাব", en: "Kebab" },
        icon: "kebab",
        image: "/images/products/kebab-egg-ai.jpg",
        sortOrder: 4,
        isActive: true,
    },
    {
        _id: "6750c0000000000000000005",
        slug: "sweets",
        name: { bn: "মিষ্টি", en: "Sweets" },
        icon: "sweets",
        image: null,
        sortOrder: 6,
        isActive: true,
    },
    {
        _id: "6750c0000000000000000006",
        slug: "honey-nuts",
        name: { bn: "মধু ও বাদাম", en: "Honey & Nuts" },
        icon: "honey",
        image: "https://images.unsplash.com/photo-1548365329-c628c7005461",
        sortOrder: 7,
        isActive: true,
    },
    {
        // Added from the client's menu (2026-12-09, D48). No photo yet.
        _id: "6750c0000000000000000007",
        slug: "momo",
        name: { bn: "মোমো", en: "Momo" },
        icon: "momo",
        image: null,
        sortOrder: 5,
        isActive: true,
    },
];
