import { REQUEST_TIMEOUT_MS } from '@/config/constants';

// Public (unauthenticated) API calls; admin calls go through admin-api.ts
export async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    try {
        const res = await fetch(`${import.meta.env.VITE_API}${path}`, {
            ...init,
            signal: controller.signal,
            headers: { 'Content-Type': 'application/json', ...init.headers },
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return (await res.json()) as T;
    } finally {
        clearTimeout(timeout);
    }
}
