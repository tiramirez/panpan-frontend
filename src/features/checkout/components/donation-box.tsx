import { ChangeEvent, useState } from 'react';
import { Campaign } from '@/types/catalog';
import { isNumeric } from '../utils/validation';

interface DonationBoxProps {
    campaign: Campaign;
    selected: number;
    onChange: (value: number) => void;
}

export function DonationBox({ campaign, selected, onChange }: DonationBoxProps) {
    const [customAmount, setCustomAmount] = useState(0);
    const [isCustom, setIsCustom] = useState(false);
    const [isValidCustom, setIsValidCustom] = useState(true);
    const amount = isCustom ? customAmount : selected;

    const selectOption = (value: number) => {
        setIsCustom(false);
        onChange(value);
    };

    const selectOther = () => {
        setIsCustom(true);
        onChange(customAmount);
    };

    const handleCustomChange = (event: ChangeEvent<HTMLInputElement>) => {
        const raw = event.target.value;
        if (raw && raw.match(isNumeric)) {
            onChange(parseFloat(raw));
            setCustomAmount(parseFloat(raw));
            setIsValidCustom(true);
        } else if (isNaN(parseFloat(raw))) {
            onChange(0);
            setCustomAmount(0);
            setIsValidCustom(true);
        } else {
            setIsValidCustom(false);
        }
    };

    const chip = (active: boolean) =>
        `${active ? 'ring bg-brand-rose-light ring-brand-rose' : 'bg-gray-200 hover:bg-gray-300'} text-gray-700 md:py-1 px-4 rounded cursor-pointer`;

    return (
        <div className="pb-4">
            <h4 className="text-lg font-semibold mb-2">{campaign.title}</h4>
            <p className="font-sans">{campaign.description}</p>
            <div className="flex space-x-2 mt-4 pl-1 py-1 overflow-x-scroll">
                {campaign.options.map((option) => (
                    <button key={option.label} className={chip(amount === option.value && !isCustom)} onClick={() => selectOption(option.value)}>
                        {option.label}
                    </button>
                ))}
                <button id={`${campaign.id}-other`} className={chip(isCustom)} onClick={selectOther}>Other</button>
                <input
                    aria-label={`Other ${campaign.id} amount`}
                    onChange={handleCustomChange}
                    placeholder="0.00"
                    className={`${isCustom ? 'ring ring-brand-rose' : 'border border-gray-300'} bg-white w-20 px-1 rounded`}
                    disabled={!isCustom}
                />
            </div>
            {isCustom && !isValidCustom && !!customAmount && <p className="font-bold text-red-500">You have to use a valid amount.</p>}
            {isCustom && isValidCustom && customAmount > campaign.max && <p className="font-bold text-red-500">{`The maximum amount is $${campaign.max}`}</p>}
        </div>
    );
}
