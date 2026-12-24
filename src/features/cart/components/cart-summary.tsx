import { Money } from '@/components/ui/money';
import { useCart } from '@/lib/cart';
import { useStoreConfig } from '@/lib/store-config';

export function CartSummary({ large = false }: { large?: boolean }) {
    const { subtotal, total } = useCart();
    const { serviceFee } = useStoreConfig();
    const row = large ? 'text-sm' : 'text-[13px]';
    return (
        <div className="flex flex-col gap-1.5">
            <div className={`flex justify-between text-[#6B605A] ${row}`}>
                <span>Subtotal</span>
                <Money value={subtotal} />
            </div>
            <div className={`flex justify-between text-[#6B605A] ${row}`}>
                <span>Service fee</span>
                <Money value={serviceFee} />
            </div>
            <div className={`flex justify-between font-bold text-brand-text-primary border-t border-brand-border pt-1.5 mt-0.5 ${large ? 'text-[15px]' : 'text-[14px]'}`}>
                <span>Estimated total</span>
                <Money value={total} />
            </div>
        </div>
    );
}
