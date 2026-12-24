import { useStoreClosed, useStoreConfig } from '@/lib/store-config';

const logo = '/logo.svg';

interface StoreHeaderProps {
    // Header shrinks once the product list is scrolled
    scrolled: boolean;
    onOpenNewsletter: () => void;
}

const StoreHeader = ({ scrolled, onOpenNewsletter }: StoreHeaderProps) => {
    const { schedule, pickup } = useStoreConfig();
    const closed = useStoreClosed();

    return (
        <>
        <header className={`sticky top-0 flex flex-grow-0 bg-white border-b border-brand-border px-4 md:px-8 items-center z-10 transition-all duration-300 ${scrolled ? 'h-[48px]' : 'h-[76px]'}`}>
            {/* Desktop header */}
            <div className="hidden md:flex flex-auto w-full max-w-[1200px] mx-auto px-4 md:px-8 gap-7 overflow-hidden">
                <div className="flex items-center gap-[18px] flex-shrink-0">
                    <img src={logo} alt="PanPan" className={`transition-all duration-300 ${scrolled ? 'h-8' : 'h-14'}`} />
                    <div className="text-[10px] font-semibold tracking-[0.15em] uppercase text-brand-warm-gray pt-px">
                        {schedule.tagline}
                    </div>
                </div>
                <div className="flex flex-1" />
                <div className="text-right text-[13px] leading-relaxed text-[#6B605A]">
                    <div className="font-semibold text-brand-text-primary">{schedule.orderDeadline}</div>
                    <div>{[...pickup.windows, pickup.location].join(' · ')}</div>
                </div>
            </div>
            {/* Mobile header */}
            <div className="flex flex-auto justify-between items-center md:hidden">
                <img src={logo} alt="PanPan" className="h-14" />
                <button onClick={onOpenNewsletter} className="px-3 py-1.5 bg-brand-rose-light text-brand-text-primary text-sm rounded">
                    Newsletter
                </button>
            </div>
        </header>
        {closed && (
            <div role="status" className="bg-brand-rose-light text-brand-text-primary text-sm text-center px-4 py-2">
                <span className="font-semibold">We are closed.</span> {schedule.closedMessage}
            </div>
        )}
        </>
    );
};

export default StoreHeader;
