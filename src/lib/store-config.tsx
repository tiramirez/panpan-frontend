import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { STORE_DEFAULTS } from '@/config/store-defaults';
import { apiFetch } from '@/lib/api-client';
import { Campaign, StoreConfig } from '@/types/catalog';

const StoreConfigContext = createContext<StoreConfig>(STORE_DEFAULTS);

// Renders immediately with defaults, then swaps in GET /config
export function StoreConfigProvider({ children }: { children: ReactNode }) {
    const [config, setConfig] = useState<StoreConfig>(STORE_DEFAULTS);

    useEffect(() => {
        apiFetch<{ ok: boolean; data?: StoreConfig }>('config')
            .then((res) => {
                if (res.ok && res.data) setConfig({ ...STORE_DEFAULTS, ...res.data });
            })
            .catch((error) => console.log('Error loading store config', error instanceof Error ? error.message : error));
    }, []);

    return (
        <StoreConfigContext.Provider value={config}>
            {children}
        </StoreConfigContext.Provider>
    );
}

export const useStoreConfig = () => useContext(StoreConfigContext);

export const useCampaign = (id: Campaign['id']) => {
    const campaign = useStoreConfig().campaigns.find((c) => c.id === id);
    return campaign?.enabled ? campaign : null;
};

// True only once the backend confirms the store is closed; unknown status doesn't block ordering
export const useStoreClosed = () => useStoreConfig().store?.isOpen === false;
