import { useCart } from '@/lib/cart';
import { useStoreClosed } from '@/lib/store-config';
import { CartLine } from './cart-line';
import { CartSummary } from './cart-summary';

export function CartPanel({ onCheckout }: { onCheckout: () => void }) {
    const { lines, reset } = useCart();
    const closed = useStoreClosed();
    return (
        <div className="bg-white rounded-xl border border-brand-border shadow-[0_2px_10px_rgba(26,21,20,0.06)] overflow-hidden">
            <div className="px-5 py-[18px] border-b border-[#F0EBE7]">
                <h2 className="font-display text-[17px] font-bold text-brand-text-primary">Your cart</h2>
            </div>

            <div className="px-5 pt-3.5">
                {lines.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-4 text-brand-warm-gray">
                        <span className="text-3xl opacity-50 mb-2">🛒</span>
                        <p className="text-[13px] text-center leading-relaxed">Nothing here yet.<br />Add something tasty!</p>
                    </div>
                ) : (
                    <div className="max-h-[210px] overflow-y-auto mb-2.5 flex flex-col">
                        {lines.map((line) => <CartLine key={line.product.id} line={line} size="compact" />)}
                    </div>
                )}
                <div className="border-t border-[#F0EBE7] pt-3 mb-3.5">
                    <CartSummary />
                </div>
            </div>

            <div className="px-4 pb-4 flex flex-col gap-2">
                <button className="w-full bg-brand-rose text-white rounded-lg py-3 text-[14px] font-semibold hover:bg-brand-terracotta disabled:opacity-50 disabled:cursor-not-allowed tracking-wide" onClick={onCheckout} disabled={closed}>
                    {closed ? 'Store closed' : 'Checkout →'}
                </button>
                <button className="w-full bg-transparent border border-brand-border text-brand-warm-gray rounded-lg py-2.5 text-[13px] hover:bg-brand-cream" onClick={reset}>
                    Reset cart
                </button>
            </div>
        </div>
    );
}
