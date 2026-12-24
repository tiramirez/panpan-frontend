import { ReactNode } from 'react';

interface BottomSheetProps {
    title: string;
    onClose: () => void;
    // Optional sticky footer (summary, actions)
    footer?: ReactNode;
    // Consent must be answered, so it has no backdrop dismiss or close button
    dismissible?: boolean;
    children: ReactNode;
}

export function BottomSheet({ title, onClose, footer, dismissible = true, children }: BottomSheetProps) {
    return (
        <div
            className="fixed inset-0 z-[200] flex items-end justify-center md:hidden bg-brand-text-primary/50"
            onClick={dismissible ? onClose : undefined}
        >
            <div
                className="bg-white rounded-t-2xl w-full max-w-[480px] max-h-[88dvh] overflow-hidden flex flex-col"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="px-6 py-5 border-b border-brand-border flex justify-between items-center flex-shrink-0">
                    <h2 className="font-display text-xl font-bold text-brand-text-primary">{title}</h2>
                    {dismissible && (
                        <button
                            aria-label="Close"
                            className="w-8 h-8 rounded-full flex items-center justify-center text-brand-warm-gray bg-[#F0E8E4]"
                            onClick={onClose}
                        >
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M1 1L13 13M13 1L1 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                            </svg>
                        </button>
                    )}
                </div>
                <div className="overflow-y-auto flex-1 px-6 py-4">{children}</div>
                {footer && <div className="px-6 py-4 border-t border-brand-border bg-brand-cream flex-shrink-0">{footer}</div>}
            </div>
        </div>
    );
}
