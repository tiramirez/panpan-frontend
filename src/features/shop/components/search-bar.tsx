interface SearchBarProps {
    value: string;
    onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
    return (
        <div className="hidden md:flex items-center bg-white border-[1.5px] border-brand-border rounded-lg px-3 gap-1.5 mb-4">
            <span className="text-brand-warm-gray text-[15px] flex-shrink-0 pointer-events-none">🔍</span>
            <input
                type="text"
                placeholder="Search this week's products…"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="flex-1 py-2.5 px-1 border-none outline-none text-sm bg-transparent text-brand-text-primary"
            />
            {value && (
                <button onClick={() => onChange('')} className="text-brand-warm-gray text-xl leading-none px-1">×</button>
            )}
        </div>
    );
}
