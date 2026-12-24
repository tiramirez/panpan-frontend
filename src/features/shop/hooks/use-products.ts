import { useEffect, useState } from 'react';
import { PRODUCTS_MAX_RETRIES, PRODUCTS_RETRY_DELAY_MS } from '@/config/constants';
import { useCart } from '@/lib/cart';
import { getProducts } from '../api/get-products';

// Waits for consent so the device id (and experiment variant) is known before fetching
export function useProducts(enabled: boolean) {
    const { catalog, setCatalog } = useCart();
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (!enabled) return;
        let cancelled = false;
        let retryTimer: ReturnType<typeof setTimeout>;

        async function load(attempt: number) {
            try {
                const products = await getProducts();
                if (cancelled) return;
                setCatalog(products);
                setIsLoading(false);
            } catch (error) {
                if (cancelled) return;
                if (attempt < PRODUCTS_MAX_RETRIES) {
                    retryTimer = setTimeout(() => load(attempt + 1), PRODUCTS_RETRY_DELAY_MS);
                } else {
                    console.log('Max retries reached. Failed to fetch items.', error);
                    setIsLoading(false);
                }
            }
        }

        load(0);
        return () => {
            cancelled = true;
            clearTimeout(retryTimer);
        };
    }, [enabled, setCatalog]);

    return { products: catalog, isLoading };
}
