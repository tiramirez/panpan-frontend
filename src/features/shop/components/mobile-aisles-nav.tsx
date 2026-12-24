import { KeyboardEvent, useEffect, useRef, useState } from 'react';
import { CategoryFilter, categoryLabel } from '../utils/categories';

interface MobileAislesNavProps {
    categories: string[];
    active: CategoryFilter;
    onSelect: (category: CategoryFilter) => void;
    onSearch: (query: string) => void;
    scrolled: boolean;
}

export function MobileAislesNav({ categories, active, onSelect, onSearch, scrolled }: MobileAislesNavProps) {
    const [isSearchMode, setIsSearchMode] = useState(false);
    const [inputValue, setInputValue] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (isSearchMode) inputRef.current?.focus();
    }, [isSearchMode]);

    function openSearch() {
        setIsSearchMode(true);
        setInputValue('');
        onSelect(null);
        onSearch('');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function closeSearch() {
        setIsSearchMode(false);
        setInputValue('');
        onSearch('');
    }

    function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
        if (e.key === 'Escape') closeSearch();
    }

    // Shrink ~20% vertically when scrolled
    const chipSize = scrolled ? 'px-3 py-[5px] text-xs' : 'px-3.5 py-[7px] text-[13px]';
    const options: CategoryFilter[] = [null, ...categories];

    return (
        <div
            className={`flex md:hidden bg-white border-b border-brand-border flex-shrink-0 items-center sticky z-10 gap-2 px-4 transition-all duration-300 ${
                scrolled ? 'py-1.5 top-[48px]' : 'py-2.5 top-[76px]'
            }`}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
            {/* Magnifying glass — always first */}
            <button
                onClick={(e) => { e.stopPropagation(); if (isSearchMode) closeSearch(); else openSearch(); }}
                aria-label={isSearchMode ? 'Close search' : 'Search products'}
                className={`flex-shrink-0 flex items-center justify-center rounded-full cursor-pointer transition-all duration-300 ${
                    scrolled ? 'w-7 h-7' : 'w-[34px] h-[34px]'
                } ${isSearchMode ? 'bg-brand-rose' : 'bg-brand-rose-wash border-[1.5px] border-brand-border'}`}
            >
                {isSearchMode ? (
                    <span className="text-white text-base leading-none">×</span>
                ) : (
                    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-brand-rose-dark">
                        <circle cx="6.5" cy="6.5" r="5" stroke="currentColor" strokeWidth="1.5" />
                        <line x1="10.5" y1="10.5" x2="14" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                )}
            </button>

            {isSearchMode ? (
                <input
                    ref={inputRef}
                    type="text"
                    value={inputValue}
                    onChange={(e) => { setInputValue(e.target.value); onSearch(e.target.value); }}
                    onKeyDown={handleKeyDown}
                    onClick={(e) => e.stopPropagation()}
                    placeholder="Search products…"
                    className="flex-1 border-none outline-none bg-transparent text-sm text-brand-text-primary"
                />
            ) : (
                <div className="flex flex-1 overflow-x-auto gap-2 [scrollbar-width:none]">
                    {options.map((category) => {
                        const isActive = active === category;
                        return (
                            <button
                                key={category ?? '__all'}
                                onClick={(e) => { e.stopPropagation(); onSelect(category); }}
                                className={`whitespace-nowrap rounded-full flex-shrink-0 cursor-pointer font-medium transition-all duration-300 ${chipSize} ${
                                    isActive ? 'bg-brand-rose text-white' : 'bg-brand-rose-wash text-brand-rose-dark border-[1.5px] border-brand-border'
                                }`}
                            >
                                {categoryLabel(category).split(' ').slice(0, 2).join(' ')}
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
