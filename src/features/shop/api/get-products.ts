import { apiFetch } from '@/lib/api-client';
import { getDeviceId, setActiveExperiment } from '@/lib/tracking';
import { Product, StoreProduct } from '@/types/catalog';

interface ProductsResponse {
    ok?: boolean;
    data?: { Items?: Product[] } | Product[];
    experiment?: { id: string; variant: string; expires_at: string };
}

export async function getProducts(): Promise<StoreProduct[]> {
    const json = await apiFetch<ProductsResponse>(`products?did=${getDeviceId()}`);
    if (json.experiment) {
        setActiveExperiment(json.experiment.id, json.experiment.variant, json.experiment.expires_at);
    }
    const data = json.data ?? [];
    const items = Array.isArray(data) ? data : data.Items ?? [];
    return items.map((item) => ({ ...item, id: item.id ?? item.name }));
}
