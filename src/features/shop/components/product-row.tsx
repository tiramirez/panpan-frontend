import { Money } from '@/components/ui/money';
import { StoreProduct } from '@/types/catalog';

interface ProductRowProps {
    product: StoreProduct;
    quantity: number;
    onIncrement: () => void;
    onDecrement: () => void;
}

export function ProductRow({ product, quantity, onIncrement, onDecrement }: ProductRowProps) {
    const unitPrefix = product.unit === 'each' ? ' ' : ' per ';
    return (
        <div className="flex items-center px-5 py-4 border-b border-[#F0EBE7] last:border-b-0 justify-between">
            <div className="flex-1 min-w-0 pr-5">
                <div className="text-[16px] font-medium text-brand-text-primary leading-snug">{product.name}</div>
                <div className="text-[14px] text-brand-warm-gray mt-0.5">
                    <Money value={product.price} />
                    {unitPrefix}{product.unit}
                </div>
            </div>
            <div className="flex flex-col items-end gap-1 flex-shrink-0">
                <div className="flex items-center gap-2.5">
                    <button
                        aria-label={`Remove one ${product.name}`}
                        className="w-8 h-8 flex items-center justify-center bg-gray-100 text-gray-700 text-lg font-bold rounded-full border border-gray-300 hover:bg-gray-200"
                        onClick={onDecrement}
                    >−</button>
                    <span className="text-base font-semibold min-w-[20px] text-center tabular-nums text-brand-text-primary">{quantity}</span>
                    <button
                        aria-label={`Add one ${product.name}`}
                        className={`w-8 h-8 flex items-center justify-center text-lg font-bold rounded-full ${quantity > 0 ? 'bg-brand-rose text-white' : 'border border-brand-rose text-brand-rose bg-brand-off-white'}`}
                        onClick={onIncrement}
                    >+</button>
                </div>
                <Money className="text-[13px] font-semibold text-brand-rose tabular-nums" value={product.price * quantity} />
            </div>
        </div>
    );
}
