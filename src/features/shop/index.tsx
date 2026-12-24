import { ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import { useIsMobile } from '@/hooks/use-is-mobile';
import { AislesNav } from './components/aisles-nav';
import { MobileAislesNav } from './components/mobile-aisles-nav';
import { ProductList } from './components/product-list';
import { SearchBar } from './components/search-bar';
import { useProducts } from './hooks/use-products';
import { useScrollState } from './hooks/use-scroll-state';
import { CategoryFilter, categoryLabel, filterProducts, getCategories } from './utils/categories';
import { weekLabel } from './utils/week';

interface ShopProps {
    // False until tracking consent is resolved; products are fetched after that
    enabled: boolean;
    onScrolledChange: (scrolled: boolean) => void;
    onOpenNewsletter: () => void;
    // Desktop right sidebar (the cart panel)
    sidebar: ReactNode;
}

const Shop = ({ enabled, onScrolledChange, onOpenNewsletter, sidebar }: ShopProps) => {
    const isMobile = useIsMobile();
    const listRef = useRef<HTMLElement>(null);
    const { products } = useProducts(enabled);
    const { scrolled, bounceClass, clearBounce, onListScroll } = useScrollState(isMobile, listRef);
    const [category, setCategory] = useState<CategoryFilter>(null);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => onScrolledChange(scrolled), [scrolled, onScrolledChange]);

    const categories = useMemo(() => getCategories(products), [products]);
    const visible = useMemo(() => filterProducts(products, category, searchQuery), [products, category, searchQuery]);
    const inCategoryCount = useMemo(() => filterProducts(products, category, '').length, [products, category]);

    function selectCategory(next: CategoryFilter) {
        setCategory(next);
        setSearchQuery('');
        if (isMobile) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else if (listRef.current) {
            listRef.current.scrollTop = 0;
        }
    }

    return (
        <>
            <MobileAislesNav categories={categories} active={category} onSelect={selectCategory} onSearch={setSearchQuery} scrolled={scrolled} />

            <div className="flex flex-auto w-full max-w-[1200px] mx-auto px-4 md:px-8 gap-0 md:gap-7 md:overflow-hidden">
                {/* Left sidebar – aisles */}
                <aside className="hidden md:flex flex-col w-48 flex-shrink-0 overflow-y-auto py-6 mr-7">
                    <AislesNav categories={categories} active={category} onSelect={selectCategory} />
                    <div className="mt-5 pt-4 border-t border-brand-border">
                        <button onClick={onOpenNewsletter} className="w-full px-3 py-2.5 bg-brand-rose-wash border border-[#EAD5CE] rounded-lg text-[13px] font-medium text-brand-rose-dark text-center hover:bg-brand-rose-light">
                            📋 This week's newsletter
                        </button>
                    </div>
                </aside>

                {/* Center – product list */}
                <main ref={listRef} onScroll={onListScroll} className="flex-1 min-w-0 md:overflow-y-auto pt-4 pb-24 md:py-8">
                    <div className={bounceClass} onAnimationEnd={clearBounce}>
                        <div className="mb-5 hidden md:block">
                            <div className="text-sm font-bold tracking-[0.1em] uppercase text-brand-rose mb-1.5">
                                → Week of {weekLabel()}
                            </div>
                            <div className="flex justify-between items-center">
                                <h1 className="font-display text-2xl font-bold text-brand-text-primary">{categoryLabel(category)}</h1>
                                <span className="text-sm text-brand-warm-gray">{inCategoryCount} items</span>
                            </div>
                        </div>
                        <SearchBar value={searchQuery} onChange={setSearchQuery} />
                        <ProductList products={visible} />
                    </div>
                </main>

                {/* Right sidebar – cart */}
                <aside className="hidden md:flex flex-col w-64 flex-shrink-0 overflow-y-auto py-6 ml-7">
                    {sidebar}
                </aside>
            </div>
        </>
    );
};

export default Shop;
