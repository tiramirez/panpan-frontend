import { BottomSheet } from '@/components/ui/bottom-sheet';
import { useCart } from '@/lib/cart';
import { useStoreClosed } from '@/lib/store-config';
import { CartLine } from './cart-line';
import { CartSummary } from './cart-summary';

export function MobileCartSheet({ onClose, onCheckout }: { onClose: () => void; onCheckout: () => void }) {
    const { lines, reset } = useCart();
    const closed = useStoreClosed();
    return (
        <BottomSheet
            title="Your cart"
            onClose={onClose}
            footer={
                <>
                    <div className="mb-4"><CartSummary large /></div>
                    <div className="flex gap-2.5">
                        <button className="px-4 py-3 border-[1.5px] border-brand-border rounded-lg bg-white text-brand-warm-gray text-sm hover:bg-brand-cream flex-shrink-0" onClick={reset}>
                            Reset
                        </button>
                        <button
                            className="flex-1 py-3 bg-brand-rose text-white border-none rounded-lg text-[15px] font-semibold hover:bg-brand-terracotta disabled:opacity-50 disabled:cursor-not-allowed"
                            onClick={() => { onClose(); onCheckout(); }}
                            disabled={closed}
                        >{closed ? 'Store closed' : 'Checkout →'}</button>
                    </div>
                </>
            }
        >
            {lines.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-10 text-brand-warm-gray">
                    <div className="text-4xl mb-3 opacity-50">🛒</div>
                    <div className="text-[15px] font-medium text-[#4A4240] mb-1">Nothing here yet</div>
                    <div className="text-sm">Add items from the product list.</div>
                </div>
            ) : (
                <div className="flex flex-col">
                    {lines.map((line) => <CartLine key={line.product.id} line={line} size="roomy" />)}
                </div>
            )}
        </BottomSheet>
    );
}
