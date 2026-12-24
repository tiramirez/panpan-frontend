import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useCookies } from 'react-cookie';
import { CART_COOKIE, CART_COOKIE_MAX_AGE_S } from '@/config/constants';
import { useStoreConfig } from '@/lib/store-config';
import { CartLine, StoreProduct } from '@/types/catalog';

type Quantities = Record<string, number>;
type ProductId = StoreProduct['id'];
interface SavedCart {
    menuVersion: string | null;
    quantities: Quantities;
}

interface CartContextType {
    catalog: StoreProduct[];
    // Called once products load; drops saved quantities for products no longer on the menu
    setCatalog: (products: StoreProduct[]) => void;
    quantityOf: (id: ProductId) => number;
    increment: (id: ProductId) => void;
    decrement: (id: ProductId) => void;
    reset: () => void;
    lines: CartLine[];
    count: number;
    subtotal: number;
    total: number; // subtotal + service fee (donations/tips are added at checkout)
}

const CartContext = createContext<CartContextType | null>(null);

// Legacy carts were stored as an array of product objects (and never actually
// persisted: they expired on the previous Sunday), so only the new shape is read.
function readSaved(value: unknown): SavedCart {
    if (value && typeof value === 'object' && !Array.isArray(value) && 'quantities' in value) {
        const saved = value as Partial<SavedCart>;
        return { menuVersion: saved.menuVersion ?? null, quantities: saved.quantities ?? {} };
    }
    return { menuVersion: null, quantities: {} };
}

export function CartProvider({ children }: { children: ReactNode }) {
    const { serviceFee, store } = useStoreConfig();
    const menuVersion = store?.menuVersion ?? null;
    const [cookies, setCookie, removeCookie] = useCookies([CART_COOKIE]);
    const [catalog, setCatalogState] = useState<StoreProduct[]>([]);
    const [saved] = useState(() => readSaved(cookies[CART_COOKIE]));
    const [quantities, setQuantities] = useState<Quantities>(saved.quantities);
    // Version the saved cart belongs to; adopts the live one once /config loads
    const cartVersion = useRef(saved.menuVersion);

    const persist = useCallback((next: Quantities) => {
        if (Object.keys(next).length === 0) {
            removeCookie(CART_COOKIE, { path: '/' });
        } else {
            const value: SavedCart = { menuVersion: cartVersion.current, quantities: next };
            setCookie(CART_COOKIE, JSON.stringify(value), { path: '/', maxAge: CART_COOKIE_MAX_AGE_S });
        }
    }, [setCookie, removeCookie]);

    const update = useCallback((fn: (prev: Quantities) => Quantities) => {
        setQuantities((prev) => {
            const next = fn(prev);
            persist(next);
            return next;
        });
    }, [persist]);

    const setCatalog = useCallback((products: StoreProduct[]) => {
        setCatalogState(products);
        const ids = new Set(products.map((p) => String(p.id)));
        update((prev) => Object.fromEntries(Object.entries(prev).filter(([id]) => ids.has(id))));
    }, [update]);

    const increment = useCallback((id: ProductId) => {
        update((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    }, [update]);

    const decrement = useCallback((id: ProductId) => {
        update((prev) => {
            const { [id]: current = 0, ...rest } = prev;
            return current > 1 ? { ...rest, [id]: current - 1 } : rest;
        });
    }, [update]);

    const reset = useCallback(() => update(() => ({})), [update]);

    // A new menu was published since this cart was saved: start over
    useEffect(() => {
        if (!menuVersion || cartVersion.current === menuVersion) return;
        const stale = cartVersion.current !== null;
        cartVersion.current = menuVersion;
        update((prev) => (stale ? {} : prev));
    }, [menuVersion, update]);

    const value = useMemo<CartContextType>(() => {
        const lines = catalog
            .filter((product) => (quantities[product.id] ?? 0) > 0)
            .map((product) => ({ product, quantity: quantities[product.id] }));
        const count = lines.reduce((sum, l) => sum + l.quantity, 0);
        const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.quantity, 0);
        return {
            catalog,
            setCatalog,
            quantityOf: (id) => quantities[id] ?? 0,
            increment,
            decrement,
            reset,
            lines,
            count,
            subtotal,
            total: subtotal + serviceFee,
        };
    }, [catalog, quantities, serviceFee, setCatalog, increment, decrement, reset]);

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) throw new Error('useCart must be used within a CartProvider');
    return context;
};
