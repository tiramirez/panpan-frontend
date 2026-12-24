import { ReactNode } from 'react';
import { useIsMobile } from '@/hooks/use-is-mobile';
import { BottomSheet } from './bottom-sheet';
import { Modal } from './modal';

interface ResponsiveDialogProps {
    open: boolean;
    onClose: () => void;
    title: string;
    // Mobile renders the footer pinned below the scroll area; desktop renders it after the body
    footer?: ReactNode;
    children: ReactNode;
}

// Modal on desktop, bottom sheet on mobile
export function ResponsiveDialog({ open, onClose, title, footer, children }: ResponsiveDialogProps) {
    const isMobile = useIsMobile();
    if (!open) return null;

    if (isMobile) {
        return (
            <BottomSheet title={title} onClose={onClose} footer={footer}>
                {children}
            </BottomSheet>
        );
    }

    return (
        <Modal open={open} onClose={onClose}>
            <h2 className="text-2xl font-bold mb-4">{title}</h2>
            {children}
            {footer}
        </Modal>
    );
}
