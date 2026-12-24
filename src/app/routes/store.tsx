import { useState } from 'react';
import { AlertModal, AlertMessage } from '@/components/ui/alert-modal';
import Cart from '@/features/cart';
import Checkout from '@/features/checkout';
import ConsentBanner from '@/features/consent';
import NewsletterReader from '@/features/newsletter-reader';
import Shop from '@/features/shop';
import StoreHeader from '@/features/store-header';
import { CartProvider } from '@/lib/cart';
import { StoreConfigProvider } from '@/lib/store-config';
import { needsConsent } from '@/lib/tracking';

const Store = () => {
    const [consentResolved, setConsentResolved] = useState(() => !needsConsent());
    const [showNewsletter, setShowNewsletter] = useState(true);
    const [showCheckout, setShowCheckout] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [result, setResult] = useState<AlertMessage | null>(null);

    const openCheckout = () => setShowCheckout(true);
    const toggleNewsletter = () => setShowNewsletter((v) => !v);

    return (
        <StoreConfigProvider>
            <CartProvider>
                <div className="flex flex-col md:h-[100dvh] md:overflow-y-hidden bg-brand-cream">
                    <NewsletterReader open={showNewsletter} onClose={() => setShowNewsletter(false)} />
                    <Checkout
                        open={showCheckout}
                        onClose={() => setShowCheckout(false)}
                        onResult={({ title, body }) => setResult({ title, body })}
                    />
                    <AlertModal message={result} onClose={() => setResult(null)} />

                    <StoreHeader scrolled={scrolled} onOpenNewsletter={toggleNewsletter} />
                    <Shop
                        enabled={consentResolved}
                        onScrolledChange={setScrolled}
                        onOpenNewsletter={toggleNewsletter}
                        sidebar={<Cart variant="panel" onCheckout={openCheckout} />}
                    />
                    <Cart variant="mobile" onCheckout={openCheckout} />

                    {!consentResolved && <ConsentBanner onResolved={() => setConsentResolved(true)} />}
                </div>
            </CartProvider>
        </StoreConfigProvider>
    );
};

export default Store;
