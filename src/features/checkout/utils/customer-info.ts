const CUSTOMER_INFO_KEY = 'panpan-customer-info';

export interface CustomerInfo {
    firstName: string;
    lastName: string;
    phone: string;
    validPhone: boolean | null;
    email: string;
    validEmail: boolean | null;
    additionalEmails: string[];
    additionalEmailsValid: boolean[];
    needsReentry: boolean;
}

export type NameProblem = 'missing_first' | 'missing_last' | 'same';

export function normalizeName(value: unknown) {
    return String(value ?? '').trim().split(/\s+/).filter(Boolean).join(' ');
}

export function getNameProblem({ firstName, lastName }: Pick<CustomerInfo, 'firstName' | 'lastName'>): NameProblem | null {
    const first = normalizeName(firstName);
    const last = normalizeName(lastName);
    if (!first) return 'missing_first';
    if (!last) return 'missing_last';
    if (first.toLowerCase() === last.toLowerCase()) return 'same';
    return null;
}

export function hasSavedCustomerInfo() {
    try {
        return !!localStorage.getItem(CUSTOMER_INFO_KEY);
    } catch {
        return false;
    }
}

const EMPTY: CustomerInfo = {
    firstName: '',
    lastName: '',
    phone: '',
    validPhone: null,
    email: '',
    validEmail: null,
    additionalEmails: [],
    additionalEmailsValid: [],
    needsReentry: false,
};

// Saved info with a bad name (missing, or first == last) comes back with empty
// names and needsReentry so the customer has to type them again.
export function loadSavedCustomerInfo(): CustomerInfo {
    try {
        const saved = localStorage.getItem(CUSTOMER_INFO_KEY);
        if (saved) {
            const p = JSON.parse(saved);
            const needsReentry = getNameProblem(p) !== null;
            return {
                ...EMPTY,
                firstName: needsReentry ? '' : p.firstName,
                lastName: needsReentry ? '' : p.lastName,
                phone: p.phone || '',
                validPhone: !!p.phone,
                email: p.email || '',
                validEmail: !!p.email,
                needsReentry,
            };
        }
    } catch {}
    return EMPTY;
}

export function saveCustomerInfo({ firstName, lastName, phone, email }: CustomerInfo) {
    try {
        localStorage.setItem(CUSTOMER_INFO_KEY, JSON.stringify({
            firstName: normalizeName(firstName),
            lastName: normalizeName(lastName),
            phone,
            email,
        }));
    } catch {}
}

export function clearCustomerInfo() {
    try {
        localStorage.removeItem(CUSTOMER_INFO_KEY);
    } catch {}
}
