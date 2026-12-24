export function CommentsField({ value, onChange }: { value: string; onChange: (value: string) => void }) {
    return (
        <div className="w-full pb-4">
            <label htmlFor="checkout-comments" className="block font-semibold text-sm md:text-base mb-1">Comments:</label>
            <textarea
                id="checkout-comments"
                className="w-full px-3 py-2 border border-brand-border rounded text-sm"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Tell us what you think …"
                rows={3}
            />
        </div>
    );
}
