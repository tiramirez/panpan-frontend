import { useEffect, useRef, useState } from 'react';
import { Money } from '@/components/ui/money';
import { useCart } from '@/lib/cart';
import { useStoreClosed } from '@/lib/store-config';

export function MobileCartBar({ onOpenCart, onCheckout }: { onOpenCart: () => void; onCheckout: () => void }) {
    const { count, total } = useCart();
    const closed = useStoreClosed();
    const [pop, setPop] = useState(false);
    const prevCount = useRef(count);

    // Pop animation when the first item lands in the cart
    useEffect(() => {
        if (prevCount.current === 0 && count === 1) {
            setPop(true);
            const t = setTimeout(() => setPop(false), 400);
            prevCount.current = count;
            return () => clearTimeout(t);
        }
        prevCount.current = count;
    }, [count]);

    const popClass = pop ? ' animate-cart-pop' : '';

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-brand-border shadow-[0_-2px_12px_rgba(26,21,20,0.08)] flex items-center gap-3 px-4 py-3 md:hidden z-50">
            <button className="flex-1 flex flex-col text-left" onClick={onOpenCart}>
                <span className={`text-xs text-brand-warm-gray uppercase tracking-wide font-medium${popClass}`}>
                    {count} {count === 1 ? 'item' : 'items'}
                </span>
                <span className={`font-bold text-brand-text-primary${popClass}`}>
                    <Money value={total} />
                </span>
            </button>
            <button className="bg-brand-rose text-white border-none rounded-lg px-5 py-3 text-sm font-semibold hover:bg-brand-terracotta disabled:opacity-50 disabled:cursor-not-allowed" onClick={onCheckout} disabled={closed}>
                {closed ? 'Store closed' : 'Checkout →'}
            </button>
        </div>
    );
}
