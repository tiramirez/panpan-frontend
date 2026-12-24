import { CategoryFilter, categoryEmoji, categoryLabel } from '../utils/categories';

interface AislesNavProps {
    categories: string[];
    active: CategoryFilter;
    onSelect: (category: CategoryFilter) => void;
}

export function AislesNav({ categories, active, onSelect }: AislesNavProps) {
    const options: CategoryFilter[] = [null, ...categories];
    return (
        <div className="flex flex-col flex-1">
            <div className="text-[11px] font-bold tracking-[0.1em] uppercase text-brand-warm-gray mb-2.5 px-2.5">Aisles</div>
            <nav className="flex flex-col gap-0.5 overflow-y-auto flex-1">
                {options.map((category) => {
                    const isActive = active === category;
                    return (
                        <button
                            key={category ?? '__all'}
                            onClick={() => onSelect(category)}
                            className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-sm text-left transition-colors cursor-pointer ${
                                isActive ? 'bg-brand-rose text-white' : 'text-brand-text-primary hover:bg-brand-rose-light'
                            }`}
                        >
                            <span className="flex-shrink-0 w-5 text-center text-[15px]">{categoryEmoji(category)}</span>
                            <span className="flex-1 leading-snug">{categoryLabel(category)}</span>
                        </button>
                    );
                })}
            </nav>
        </div>
    );
}
