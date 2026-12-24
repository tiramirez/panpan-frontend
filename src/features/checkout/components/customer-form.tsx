import { ChangeEvent, Dispatch, Fragment, ReactNode, SetStateAction, useState } from 'react';
import { MAX_ADDITIONAL_EMAILS } from '@/config/constants';
import { CustomerInfo, getNameProblem } from '../utils/customer-info';
import { isValidEmail, isValidPhone } from '../utils/validation';

interface CustomerFormProps {
    customerInfo: CustomerInfo;
    setCustomerInfo: Dispatch<SetStateAction<CustomerInfo>>;
    showMissingInfo: boolean;
    saveInfo: boolean;
    setSaveInfo: (value: boolean) => void;
    needsReentry: boolean;
    overwriteSaved: boolean | null;
    setOverwriteSaved: (value: boolean) => void;
}

const inputClass = 'w-full px-1 border border-gray-300 rounded';
const labelClass = 'md:py-1 font-semibold text-sm md:text-base';

const ErrorRow = ({ children }: { children: ReactNode }) => (
    <tr><td></td><td><p className="font-bold text-red-500">{children}</p></td></tr>
);

export function CustomerForm({
    customerInfo, setCustomerInfo, showMissingInfo, saveInfo, setSaveInfo, needsReentry, overwriteSaved, setOverwriteSaved,
}: CustomerFormProps) {
    const [numAdditionalEmails, setNumAdditionalEmails] = useState(0);
    const nameProblem = getNameProblem(customerInfo);

    // Functional updates: autofill fires several onChange events in one tick,
    // and spreading a stale customerInfo would drop all but the last field.
    const setField = (field: 'firstName' | 'lastName') => (event: ChangeEvent<HTMLInputElement>) => {
        const val = event.target.value;
        setCustomerInfo((prev) => ({ ...prev, [field]: val }));
    };

    function handleEmailChange(event: ChangeEvent<HTMLInputElement>) {
        const val = event.target.value;
        setCustomerInfo((prev) => ({ ...prev, email: val, validEmail: isValidEmail.test(val) }));
    }

    function handlePhoneChange(event: ChangeEvent<HTMLInputElement>) {
        const val = event.target.value;
        setCustomerInfo((prev) => ({ ...prev, phone: val, validPhone: isValidPhone.test(val) }));
    }

    function handleAdditionalEmailChange(index: number, val: string) {
        setCustomerInfo((prev) => {
            const additionalEmails = [...prev.additionalEmails];
            const additionalEmailsValid = [...prev.additionalEmailsValid];
            additionalEmails[index] = val;
            additionalEmailsValid[index] = isValidEmail.test(val);
            return { ...prev, additionalEmails, additionalEmailsValid };
        });
    }

    return (
        <>
            {needsReentry && (
                <p className="mb-3 p-2 rounded bg-brand-cream text-sm text-brand-text-primary">
                    Your saved name looks incomplete. Please re-enter your first and last name.
                </p>
            )}
            <table className="w-full mb-4">
                <tbody>
                    {nameProblem === 'missing_first' && showMissingInfo && <ErrorRow>!! First Name is required</ErrorRow>}
                    <tr>
                        <td className={labelClass}><label htmlFor="checkout-first-name">First Name:</label></td>
                        <td>
                            <input id="checkout-first-name" name="given-name" autoComplete="given-name" className={inputClass}
                                value={customerInfo.firstName} onChange={setField('firstName')} type="text" required />
                        </td>
                    </tr>
                    {nameProblem === 'missing_last' && showMissingInfo && <ErrorRow>!! Last Name is required</ErrorRow>}
                    {nameProblem === 'same' && showMissingInfo && <ErrorRow>!! First and last name can't be the same</ErrorRow>}
                    <tr>
                        <td className={labelClass}><label htmlFor="checkout-last-name">Last Name:</label></td>
                        <td>
                            <input id="checkout-last-name" name="family-name" autoComplete="family-name" className={inputClass}
                                value={customerInfo.lastName} onChange={setField('lastName')} type="text" required />
                        </td>
                    </tr>
                    {!customerInfo.validEmail && showMissingInfo && <ErrorRow>!! Missing or Invalid Email</ErrorRow>}
                    <tr>
                        <td className={labelClass}><label htmlFor="checkout-email">Email:</label></td>
                        <td>
                            <input id="checkout-email" name="email" autoComplete="email" className={inputClass}
                                value={customerInfo.email} onChange={handleEmailChange} type="email" placeholder="your@email.com" required />
                        </td>
                    </tr>
                    {Array.from({ length: numAdditionalEmails }).map((_, i) => (
                        <Fragment key={i}>
                            {customerInfo.additionalEmails[i] && !customerInfo.additionalEmailsValid[i] && showMissingInfo && <ErrorRow>!! Invalid Email</ErrorRow>}
                            <tr>
                                <td className={labelClass}><label htmlFor={`checkout-cc-${i}`}>CC Email:</label></td>
                                <td>
                                    <input id={`checkout-cc-${i}`} className={inputClass} value={customerInfo.additionalEmails[i] || ''}
                                        onChange={(e) => handleAdditionalEmailChange(i, e.target.value)} type="email" placeholder="another@email.com" />
                                </td>
                            </tr>
                        </Fragment>
                    ))}
                    {numAdditionalEmails < MAX_ADDITIONAL_EMAILS && (
                        <tr>
                            <td></td>
                            <td>
                                <button type="button" className="text-sm text-brand-rose hover:underline mt-1" onClick={() => setNumAdditionalEmails((n) => n + 1)}>
                                    + Add another email
                                </button>
                            </td>
                        </tr>
                    )}
                    {!customerInfo.validPhone && showMissingInfo && <ErrorRow>!! Missing or Invalid Phone</ErrorRow>}
                    <tr>
                        <td className={labelClass}><label htmlFor="checkout-phone">Phone:</label></td>
                        <td>
                            <input id="checkout-phone" name="tel" autoComplete="tel" className={inputClass}
                                value={customerInfo.phone} onChange={handlePhoneChange} type="tel" placeholder="(123)4567890" required />
                        </td>
                    </tr>
                </tbody>
            </table>
            {needsReentry ? (
                !nameProblem && (
                    <div className="mb-4">
                        {overwriteSaved === null && showMissingInfo && <p className="font-bold text-red-500">!! Please choose an option</p>}
                        <p className="text-sm text-brand-text-primary mb-2">Update your saved info on this device with these details?</p>
                        <div className="flex gap-2">
                            {([[true, 'Yes, update'], [false, 'No, only for this order']] as const).map(([value, label]) => (
                                <button
                                    key={label}
                                    type="button"
                                    className={`px-3 py-1 rounded border text-sm ${overwriteSaved === value ? 'bg-brand-rose text-white border-brand-rose' : 'bg-white border-brand-border text-brand-text-primary'}`}
                                    onClick={() => setOverwriteSaved(value)}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>
                    </div>
                )
            ) : (
                <div className="flex items-center gap-2 mb-4">
                    <input id="save-info" type="checkbox" checked={saveInfo} onChange={(e) => setSaveInfo(e.target.checked)} className="rounded border-gray-300" />
                    <label htmlFor="save-info" className="text-sm text-brand-warm-gray cursor-pointer">Remember my info for next time</label>
                </div>
            )}
        </>
    );
}
