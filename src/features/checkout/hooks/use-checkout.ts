import { useRef, useState } from 'react';
import { useCart } from '@/lib/cart';
import { useCampaign, useStoreConfig } from '@/lib/store-config';
import { getActiveVariant, getDeviceId } from '@/lib/tracking';
import { CheckoutResponse, isSuccess, submitOrder } from '../api/submit-order';
import {
    clearCustomerInfo,
    getNameProblem,
    hasSavedCustomerInfo,
    loadSavedCustomerInfo,
    normalizeName,
    saveCustomerInfo,
} from '../utils/customer-info';
import { isValidAmount } from '../utils/validation';

export function useCheckout({ onClose, onResult }: { onClose: () => void; onResult: (res: CheckoutResponse) => void }) {
    const cart = useCart();
    const { serviceFee } = useStoreConfig();
    const donationCampaign = useCampaign('donation');
    const tipCampaign = useCampaign('tip');

    const [isLoading, setIsLoading] = useState(false);
    const [showMissingInfo, setShowMissingInfo] = useState(false);
    const [donation, setDonation] = useState(0);
    const [tip, setTip] = useState(0);
    // Stays checked once the customer opted in (their info is already saved)
    const [saveInfo, setSaveInfo] = useState(hasSavedCustomerInfo);
    const [customerInfo, setCustomerInfo] = useState(loadSavedCustomerInfo);
    // Saved info had a bad name: customer re-enters it and decides whether to overwrite what's saved
    const [needsReentry] = useState(() => customerInfo.needsReentry);
    const [overwriteSaved, setOverwriteSaved] = useState<boolean | null>(null);
    const [comment, setComment] = useState('');
    // Synchronous guard: state updates are async, so a fast double click/tap could submit twice
    const submittingRef = useRef(false);
    // Idempotency key for this checkout attempt; reused on retry, reset after success
    const checkoutIdRef = useRef<string | null>(null);

    const total = cart.subtotal + serviceFee + donation + (tipCampaign ? tip : 0);

    const orderDetails = [
        { label: 'Subtotal', value: cart.subtotal },
        { label: 'Service fee', value: serviceFee },
        ...(donationCampaign ? [{ label: 'Donation', value: donation }] : []),
        ...(tipCampaign ? [{ label: 'Tip', value: tip }] : []),
        { label: 'Total', value: total },
    ];

    async function submit() {
        if (submittingRef.current) return;
        submittingRef.current = true;
        checkoutIdRef.current ??= crypto.randomUUID();
        setIsLoading(true);

        try {
            const data = await submitOrder({
                firstName: normalizeName(customerInfo.firstName),
                lastName: normalizeName(customerInfo.lastName),
                email: customerInfo.email,
                phone: customerInfo.phone,
                additionalEmails: customerInfo.additionalEmails.filter(Boolean),
                donation,
                ...(tipCampaign && { tip }),
                lines: cart.lines,
                comments: comment,
                variant: getActiveVariant() ?? 'unknown',
                device_id: getDeviceId(),
                checkout_id: checkoutIdRef.current,
            });

            if (isSuccess(data)) {
                checkoutIdRef.current = null;
                if (needsReentry) {
                    // "No, only for this order" leaves the saved info as-is (they'll be asked again next time)
                    if (overwriteSaved) saveCustomerInfo(customerInfo);
                } else if (saveInfo) {
                    saveCustomerInfo(customerInfo);
                } else {
                    clearCustomerInfo();
                }
                cart.reset();
                onClose();
            }
            onResult(data);
        } catch {
            alert('There was an error with the order');
        } finally {
            setIsLoading(false);
            submittingRef.current = false;
        }
    }

    function placeOrder() {
        const additionalEmailsAllValid = customerInfo.additionalEmails.every(
            (e, i) => !e || customerInfo.additionalEmailsValid[i]
        );
        if (
            customerInfo.validEmail &&
            customerInfo.validPhone &&
            getNameProblem(customerInfo) === null &&
            (!needsReentry || overwriteSaved !== null) &&
            cart.subtotal > 0 &&
            (!donationCampaign || isValidAmount(donation, donationCampaign.max)) &&
            (!tipCampaign || isValidAmount(tip, tipCampaign.max)) &&
            additionalEmailsAllValid
        ) {
            submit();
        } else {
            setShowMissingInfo(true);
        }
    }

    return {
        isLoading,
        showMissingInfo,
        donationCampaign,
        tipCampaign,
        donation,
        setDonation,
        tip,
        setTip,
        orderDetails,
        customerInfo,
        setCustomerInfo,
        saveInfo,
        setSaveInfo,
        needsReentry,
        overwriteSaved,
        setOverwriteSaved,
        comment,
        setComment,
        placeOrder,
    };
}
