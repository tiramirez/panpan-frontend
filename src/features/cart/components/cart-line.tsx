import { Money } from '@/components/ui/money';
import { useCart } from '@/lib/cart';
import { CartLine as CartLineType } from '@/types/catalog';

const SIZES = {
    compact: { row: 'gap-2 py-1.5', name: 'text-[13px] truncate', btn: 'w-6 h-6 text-sm', qty: 'w-4 text-[13px]', price: 'text-[11px]', gap: 'gap-1.5' },
    roomy: { row: 'gap-3 py-3.5', name: 'text-[15px] min-w-0', btn: 'w-7 h-7 text-base', qty: 'min-w-[20px] text-[15px]', price: 'text-[13px]', gap: 'gap-2.5' },
};

export function CartLine({ line, size }: { line: CartLineType; size: keyof typeof SIZES }) {
    const { increment, decrement } = useCart();
    const s = SIZES[size];
    return (
        <div className={`flex items-center border-b border-[#F5F0EC] last:border-b-0 ${s.row}`}>
            <span className={`flex-1 text-brand-text-primary leading-snug ${s.name}`}>{line.product.name}</span>
            <div className="flex flex-col items-end gap-0.5 flex-shrink-0">
                <div className={`flex items-center ${s.gap}`}>
                    <button
                        aria-label={`Remove one ${line.product.name}`}
                        className={`flex items-center justify-center rounded-full border border-brand-border text-brand-warm-gray hover:bg-brand-cream font-bold ${s.btn}`}
                        onClick={() => decrement(line.product.id)}
                    >−</button>
                    <span className={`text-center font-bold tabular-nums ${s.qty}`}>{line.quantity}</span>
                    <button
                        aria-label={`Add one ${line.product.name}`}
                        className={`flex items-center justify-center rounded-full bg-brand-rose text-white hover:bg-brand-terracotta font-bold ${s.btn}`}
                        onClick={() => increment(line.product.id)}
                    >+</button>
                </div>
                <Money className={`font-semibold text-brand-rose tabular-nums ${s.price}`} value={line.product.price * line.quantity} />
            </div>
        </div>
    );
}
