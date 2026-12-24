import { Money } from '@/components/ui/money';

export function OrderDetailsTable({ rows }: { rows: { label: string; value: number }[] }) {
    return (
        <div className="pb-4">
            <table className="w-full text-left border-collapse">
                <tbody>
                    {rows.map((row) => (
                        <tr key={row.label}>
                            <td className="border-b md:py-1 font-semibold">{row.label}</td>
                            <td className="border-b md:py-1 text-right"><Money value={row.value} /></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
