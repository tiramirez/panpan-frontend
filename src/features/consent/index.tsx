import { useState } from 'react';
import { BottomSheet } from '@/components/ui/bottom-sheet';
import { useIsMobile } from '@/hooks/use-is-mobile';
import { Consent, setConsent } from '@/lib/tracking';
import { ConsentDetails } from './components/consent-details';

const SUMMARY = 'Panpan uses a random device ID to run product experiments. Data is anonymous and never shared.';

const ConsentBanner = ({ onResolved }: { onResolved: (choice: Consent) => void }) => {
    const isMobile = useIsMobile();
    const [expanded, setExpanded] = useState(false);

    const choose = (choice: Consent) => {
        setConsent(choice);
        onResolved(choice);
    };

    if (isMobile) {
        return (
            <BottomSheet
                title="About product experiments"
                onClose={() => {}}
                dismissible={false}
                footer={
                    <div className="flex flex-col gap-3">
                        <button onClick={() => choose('accepted')} className="w-full py-3 rounded-lg bg-brand-rose text-white text-sm font-semibold hover:bg-brand-terracotta">
                            Accept
                        </button>
                        <button onClick={() => choose('declined')} className="w-full py-3 rounded-lg border border-brand-border text-sm font-medium text-brand-warm-gray bg-white hover:bg-brand-off-white">
                            Decline
                        </button>
                    </div>
                }
            >
                <p className="mb-4 text-sm text-brand-warm-gray leading-relaxed">{SUMMARY}</p>
                <div className="text-sm text-brand-text-primary leading-relaxed">
                    <ConsentDetails />
                </div>
            </BottomSheet>
        );
    }

    return (
        <div className="fixed bottom-0 left-0 right-0 z-[200] bg-brand-off-white border-t border-brand-border shadow-[0_-2px_12px_rgba(26,21,20,0.08)]">
            {expanded && (
                <div className="max-w-[800px] mx-auto px-6 pt-4 pb-2 text-sm text-brand-text-primary leading-relaxed border-b border-brand-border">
                    <ConsentDetails />
                </div>
            )}
            <div className="flex items-center justify-center gap-4 px-6 py-3 max-w-[800px] mx-auto">
                <p className="text-sm text-brand-text-primary flex-1">
                    {SUMMARY}{' '}
                    <button onClick={() => setExpanded((e) => !e)} className="underline text-brand-warm-gray hover:text-brand-text-primary">
                        {expanded ? 'Show less' : 'Learn more'}
                    </button>
                </p>
                <div className="flex gap-2 flex-shrink-0">
                    <button onClick={() => choose('declined')} className="px-4 py-2 rounded-lg border border-brand-border text-sm font-medium text-brand-warm-gray bg-white hover:bg-brand-off-white">
                        Decline
                    </button>
                    <button onClick={() => choose('accepted')} className="px-4 py-2 rounded-lg bg-brand-rose text-white text-sm font-semibold hover:bg-brand-terracotta">
                        Accept
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ConsentBanner;
