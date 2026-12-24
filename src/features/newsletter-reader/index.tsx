import parse from 'html-react-parser';
import { useEffect, useState } from 'react';
import { ResponsiveDialog } from '@/components/ui/responsive-dialog';
import { useIsMobile } from '@/hooks/use-is-mobile';
import { getNewsletter } from './api/get-newsletter';

const NewsletterReader = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
    const isMobile = useIsMobile();
    const [content, setContent] = useState('');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        getNewsletter()
            .then((data) => setContent(data.Body ?? ''))
            .catch((error) => console.log('Error', error instanceof Error ? error.message : error))
            .finally(() => setIsLoading(false));
    }, []);

    // Desktop only pops the modal once there is something to show
    if (!isMobile && !content) return null;

    return (
        <ResponsiveDialog open={open} onClose={onClose} title="Newsletter">
            {isLoading ? (
                <p className="text-center text-brand-warm-gray py-10">Loading…</p>
            ) : content ? (
                <div className="prose prose-sm max-w-none">{parse(content)}</div>
            ) : (
                <p className="text-center text-brand-warm-gray py-10">No newsletter available.</p>
            )}
        </ResponsiveDialog>
    );
};

export default NewsletterReader;
