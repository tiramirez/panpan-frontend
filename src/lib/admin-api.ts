import { fetchAuthSession } from 'aws-amplify/auth';
import { Newsletter, Product } from '@/types/catalog';

export interface ProductsSyncResult {
    ok: boolean;
    dry_run: boolean;
    count: number;
    skipped: number;
    items: Product[];
}

async function adminFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
    const token = (await fetchAuthSession()).tokens?.accessToken?.toString();
    if (!token) throw new Error('Not signed in');

    const res = await fetch(`${import.meta.env.VITE_API}admin/${path}`, {
        ...init,
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
            ...init.headers,
        },
    });

    const data = await res.json().catch(() => null);
    if (!res.ok) {
        const detail = data?.error ?? data?.detail ?? data?.message ?? res.statusText;
        throw new Error(detail || `HTTP ${res.status}`);
    }
    return data as T;
}

export const AdminAPI = {
    previewProducts: () =>
        adminFetch<ProductsSyncResult>('update-products', {
            method: 'POST',
            body: JSON.stringify({ dry_run: true }),
        }),
    publishProducts: () =>
        adminFetch<ProductsSyncResult>('update-products', {
            method: 'POST',
            body: JSON.stringify({ dry_run: false }),
        }),
    getNewsletter: () =>
        adminFetch<{ ok: boolean; data: Newsletter }>('newsletter').then((r) => r.data),
    saveNewsletter: (body: string) =>
        adminFetch<{ ok: boolean; data: Newsletter }>('newsletter', {
            method: 'PUT',
            body: JSON.stringify({ body }),
        }).then((r) => r.data),
};
