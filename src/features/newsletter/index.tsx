import { STORE_DEFAULTS } from '@/config/store-defaults';
import { AdminAPI } from '@/lib/admin-api';
import { Newsletter } from '@/types/catalog';
import parse from 'html-react-parser';
import { useEffect, useState } from 'react';

// Same rule as checkout.py: closed when the newsletter is older than this
const STORE_OPEN_DAYS = STORE_DEFAULTS.storeOpenDays;

// updated_at is a naive UTC timestamp written by the backend
const daysSince = (updatedAt: string) =>
    Math.floor((Date.now() - new Date(`${updatedAt}Z`).getTime()) / 86_400_000);

const NewsletterEditor = () => {
    const [current, setCurrent] = useState<Newsletter | null>(null);
    const [draft, setDraft] = useState('');
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        AdminAPI.getNewsletter()
            .then((data) => {
                setCurrent(data);
                setDraft(data.Body);
            })
            .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load newsletter'))
            .finally(() => setLoading(false));
    }, []);

    async function save() {
        if (!window.confirm(`Saving the newsletter opens the store for ${STORE_OPEN_DAYS} days. Continue?`)) return;
        setSaving(true);
        setError(null);
        try {
            setCurrent(await AdminAPI.saveNewsletter(draft));
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to save newsletter');
        } finally {
            setSaving(false);
        }
    }

    if (loading) return <div>Loading newsletter...</div>;

    const isOpen = current?.updated_at ? daysSince(current.updated_at) <= STORE_OPEN_DAYS : false;

    return (
        <div>
            <h2>Newsletter</h2>
            <p>
                Last updated: {current?.updated_at ? new Date(`${current.updated_at}Z`).toLocaleString() : 'never'}
                {' '}({isOpen ? 'store open' : 'store closed'})
            </p>

            <label htmlFor="newsletter-body">HTML</label>
            <textarea
                id="newsletter-body"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                rows={16}
                style={{ width: '100%', fontFamily: 'monospace' }}
            />

            <h3>Preview</h3>
            <div>{parse(draft)}</div>

            {error && <p role="alert">{error}</p>}
            <button onClick={save} disabled={saving || !draft.trim()}>
                {saving ? 'Saving...' : 'Save and open store'}
            </button>
        </div>
    );
};

export default NewsletterEditor;
