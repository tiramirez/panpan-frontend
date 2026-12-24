import { StoreProduct } from '@/types/catalog';

// TODO: serve emoji + sort order as category metadata in products_list.json
const CATEGORY_EMOJI: Record<string, string> = {
    'all products': '🛒',
    'produce': '🌿',
    'baking': '🥜',
    'baking needs': '🥜',
    'beverages': '🥤',
    'bread': '🍞',
    'bread & baked goods': '🍞',
    'cheese': '🧀',
    'cheese & charcuterie': '🧀',
    'coffee': '☕',
    'coffee, tea & hot cocoa': '☕',
    'meat': '🥩',
    'pantry': '🫙',
    'dairy': '🥛',
};

export const ALL_PRODUCTS_LABEL = 'All Products';

// null means "all products"
export type CategoryFilter = string | null;

export const categoryEmoji = (category: CategoryFilter) =>
    CATEGORY_EMOJI[(category ?? ALL_PRODUCTS_LABEL).toLowerCase()] ?? '🏷️';

export const categoryLabel = (category: CategoryFilter) => category ?? ALL_PRODUCTS_LABEL;

export const getCategories = (products: StoreProduct[]) =>
    [...new Set(products.map((p) => p.category))].sort();

export const filterProducts = (products: StoreProduct[], category: CategoryFilter, query: string) => {
    const q = query.toLowerCase();
    return products.filter(
        (p) => (category === null || p.category === category) && (!q || p.name.toLowerCase().includes(q))
    );
};
