import { apiFetch } from '@/lib/api-client';
import { Newsletter } from '@/types/catalog';

export async function getNewsletter(): Promise<Newsletter> {
    const json = await apiFetch<{ data?: Newsletter } & Partial<Newsletter>>('newsletter');
    return (json.data ?? json) as Newsletter;
}
