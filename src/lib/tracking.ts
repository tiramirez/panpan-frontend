const CONSENT_KEY = 'panpan-tracking-consent';
const DEVICE_ID_KEY = 'panpan-device-id';
const ACTIVE_EXP_KEY = 'panpan-active-experiment';

export type Consent = 'accepted' | 'declined';

export function isTrackingEnabled() {
    return import.meta.env.VITE_TRACKING_ENABLED === 'true';
}

export function getConsent(): Consent | null {
    try {
        return localStorage.getItem(CONSENT_KEY) as Consent | null;
    } catch {
        return null;
    }
}

export function setConsent(value: Consent) {
    try {
        localStorage.setItem(CONSENT_KEY, value);
    } catch {}
}

export function needsConsent() {
    return isTrackingEnabled() && getConsent() === null;
}

export function getDeviceId(): string | null {
    if (!isTrackingEnabled()) return null;
    if (getConsent() !== 'accepted') return null;
    let id = localStorage.getItem(DEVICE_ID_KEY);
    if (!id) {
        id = crypto.randomUUID();
        localStorage.setItem(DEVICE_ID_KEY, id);
    }
    return id;
}

export function setActiveExperiment(id: string, variant: string, expiresAt: string) {
    localStorage.setItem(ACTIVE_EXP_KEY, JSON.stringify({ id, variant, expires_at: expiresAt }));
}

export function getActiveVariant(): string | null {
    const raw = localStorage.getItem(ACTIVE_EXP_KEY);
    if (!raw) return null;
    const entry = JSON.parse(raw);
    if (new Date(entry.expires_at) < new Date()) {
        localStorage.removeItem(ACTIVE_EXP_KEY);
        return null;
    }
    return entry.variant;
}
