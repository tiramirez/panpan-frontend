import { AdminAPI, ProductsSyncResult } from '@/lib/admin-api';
import { useState } from 'react';

const CatalogLoader = () => {
    const [preview, setPreview] = useState<ProductsSyncResult | null>(null);
    const [published, setPublished] = useState<ProductsSyncResult | null>(null);
    const [loading, setLoading] = useState<'preview' | 'publish' | null>(null);
    const [error, setError] = useState<string | null>(null);

    async function run(action: 'preview' | 'publish') {
        setLoading(action);
        setError(null);
        try {
            if (action === 'preview') {
                setPreview(await AdminAPI.previewProducts());
                setPublished(null);
            } else {
                const result = await AdminAPI.publishProducts();
                setPublished(result);
                setPreview(result);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Request failed');
        } finally {
            setLoading(null);
        }
    }

    return (
        <div>
            <h2>Product catalog</h2>
            <div>
                <button onClick={() => run('preview')} disabled={loading !== null}>
                    {loading === 'preview' ? 'Loading...' : 'Preview from sheet'}
                </button>
                <button onClick={() => run('publish')} disabled={loading !== null || !preview}>
                    {loading === 'publish' ? 'Publishing...' : 'Publish to store'}
                </button>
            </div>

            {error && <p role="alert">{error}</p>}
            {published && <p>Published {published.count} products to the store.</p>}

            {preview && (
                <div>
                    <p>
                        {preview.count} products
                        {preview.skipped > 0 && ` (${preview.skipped} rows skipped: missing name or price)`}
                    </p>
                    <table>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Category</th>
                                <th>Unit</th>
                                <th>Price</th>
                                <th>Producer</th>
                            </tr>
                        </thead>
                        <tbody>
                            {preview.items.map((item, idx) => (
                                <tr key={idx}>
                                    <td>{item.name}</td>
                                    <td>{item.category}</td>
                                    <td>{item.unit}</td>
                                    <td>${item.price.toFixed(2)}</td>
                                    <td>{item.producer ?? ''}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    )
}

export default CatalogLoader;
