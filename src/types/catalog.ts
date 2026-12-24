export interface Product {
    id?: string | number,
    name: string,
    unit: string,
    price: number,
    category: string,
    producer?: string
}

// Product as shown in the store: id is always resolved (falls back to name)
export interface StoreProduct extends Product {
    id: string | number,
}

export interface CartLine {
    product: StoreProduct,
    quantity: number,
}

export interface Newsletter {
    Body: string,
    updated_at: string | null
}

export interface CampaignOption {
    label: string,
    value: number,
}

// A donation box shown at checkout (charity donation, end-of-year tip jar, ...)
export interface Campaign {
    id: 'donation' | 'tip',
    enabled: boolean,
    title: string,
    description: string,
    options: CampaignOption[],
    max: number,
}

export interface StoreConfig {
    serviceFee: number,
    campaigns: Campaign[],
    schedule: {
        tagline: string,
        orderDeadline: string,
        closedMessage: string,
    },
    pickup: {
        location: string,
        address: string,
        windows: string[],
    },
    // Support address shown to customers
    contactEmail: string,
    // Days the store stays open after the newsletter is published (same rule as checkout.py)
    storeOpenDays: number,
    // Live status from GET /config; null until loaded (or if the request fails)
    store: StoreStatus | null,
}

export interface StoreStatus {
    isOpen: boolean,
    // Newsletter updated_at; changes every week, so the saved cart is dropped when it does
    menuVersion: string | null,
    closesAt: string | null,
}
