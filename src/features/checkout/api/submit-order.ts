import { apiFetch } from '@/lib/api-client';
import { CartLine } from '@/types/catalog';

export interface OrderPayload {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    additionalEmails: string[];
    donation: number;
    tip?: number;
    lines: CartLine[];
    comments: string;
    variant: string;
    device_id: string | null;
    checkout_id: string;
}

export type CheckoutCode = 'ok' | 'closed' | 'invalid_name' | 'invalid_tip' | 'invalid_donation' | 'invalid_products' | 'error';

export interface CheckoutResponse {
    // ok/code are missing from backends deployed before GET /config
    ok?: boolean;
    code?: CheckoutCode;
    message: string;
    title: string;
    body: string;
}

export const isSuccess = (res: CheckoutResponse) => res.ok ?? res.message === 'Successful POST Execution';

// Products keep the legacy ItemObject shape: send-email/process_order.py reads
// product_name, product_quantity and unit_price.
export function submitOrder({ lines, ...order }: OrderPayload) {
    return apiFetch<CheckoutResponse>('checkout', {
        method: 'POST',
        body: JSON.stringify({
            ...order,
            products: lines.map(({ product, quantity }) => ({
                id: product.id,
                product_category: product.category,
                unit_price: product.price,
                product_unit: product.unit,
                product_name: product.name,
                product_quantity: quantity,
            })),
        }),
    });
}
