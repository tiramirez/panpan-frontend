import { NumericFormat } from 'react-number-format';

export function Money({ value, className }: { value: number; className?: string }) {
    return (
        <NumericFormat
            className={className}
            value={Number(value).toFixed(2)}
            displayType="text"
            thousandSeparator={true}
            prefix="$"
        />
    );
}
