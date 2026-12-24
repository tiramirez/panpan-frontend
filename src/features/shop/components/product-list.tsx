import { useCart } from '@/lib/cart';
import { StoreProduct } from '@/types/catalog';
import { ProductRow } from './product-row';

export function ProductList({ products }: { products: StoreProduct[] }) {
    const { quantityOf, increment, decrement } = useCart();
    return (
        <div className="bg-white rounded-xl border border-brand-border overflow-hidden shadow-[0_1px_6px_rgba(26,21,20,0.04)]">
            {products.map((product) => (
                <ProductRow
                    key={product.id}
                    product={product}
                    quantity={quantityOf(product.id)}
                    onIncrement={() => increment(product.id)}
                    onDecrement={() => decrement(product.id)}
                />
            ))}
        </div>
    );
}
