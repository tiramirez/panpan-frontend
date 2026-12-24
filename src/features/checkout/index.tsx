import { ResponsiveDialog } from '@/components/ui/responsive-dialog';
import { useStoreClosed } from '@/lib/store-config';
import { CheckoutResponse } from './api/submit-order';
import { CommentsField } from './components/comments-field';
import { CustomerForm } from './components/customer-form';
import { DonationBox } from './components/donation-box';
import { OrderDetailsTable } from './components/order-details-table';
import { useCheckout } from './hooks/use-checkout';

interface CheckoutProps {
    open: boolean;
    onClose: () => void;
    // Called with the backend's title/body for both successful and rejected orders
    onResult: (response: CheckoutResponse) => void;
}

const Checkout = ({ open, onClose, onResult }: CheckoutProps) => {
    const checkout = useCheckout({ onClose, onResult });
    const closed = useStoreClosed();

    const footer = (
        <div className="flex gap-2.5 md:justify-end">
            <button
                className="px-4 py-3 md:py-1 border-[1.5px] md:border border-brand-border rounded-lg md:rounded bg-white text-brand-warm-gray md:text-brand-text-primary text-sm md:text-base hover:bg-brand-cream flex-shrink-0"
                onClick={onClose}
            >Add more items</button>
            <button
                className="flex-1 md:flex-none py-3 md:py-1 px-4 bg-brand-rose text-white rounded-lg md:rounded text-[15px] md:text-base font-semibold md:font-normal hover:bg-brand-terracotta disabled:opacity-50 disabled:cursor-not-allowed"
                onClick={checkout.placeOrder}
                disabled={checkout.isLoading || closed}
            >{closed ? 'Store closed' : checkout.isLoading ? 'Placing order…' : 'Place Order →'}</button>
        </div>
    );

    return (
        <ResponsiveDialog open={open} onClose={onClose} title="Your order" footer={checkout.isLoading ? undefined : footer}>
            {checkout.isLoading ? (
                <p className="text-center text-brand-warm-gray py-10">Loading…</p>
            ) : (
                <>
                    {checkout.tipCampaign && (
                        <DonationBox campaign={checkout.tipCampaign} selected={checkout.tip} onChange={checkout.setTip} />
                    )}
                    {checkout.donationCampaign && (
                        <DonationBox campaign={checkout.donationCampaign} selected={checkout.donation} onChange={checkout.setDonation} />
                    )}
                    <OrderDetailsTable rows={checkout.orderDetails} />
                    <CustomerForm
                        customerInfo={checkout.customerInfo}
                        setCustomerInfo={checkout.setCustomerInfo}
                        showMissingInfo={checkout.showMissingInfo}
                        saveInfo={checkout.saveInfo}
                        setSaveInfo={checkout.setSaveInfo}
                        needsReentry={checkout.needsReentry}
                        overwriteSaved={checkout.overwriteSaved}
                        setOverwriteSaved={checkout.setOverwriteSaved}
                    />
                    <CommentsField value={checkout.comment} onChange={checkout.setComment} />
                </>
            )}
        </ResponsiveDialog>
    );
};

export default Checkout;
