import { RefObject, UIEvent, useEffect, useRef, useState } from 'react';

const SCROLLED_THRESHOLD_PX = 10;

// Mobile scrolls the window; desktop scrolls the product list (listRef).
// Returns `scrolled` (header shrinks) and a bounce animation at the list edges.
export function useScrollState(isMobile: boolean, listRef: RefObject<HTMLElement | null>) {
    const [scrolled, setScrolled] = useState(false);
    const [bounceClass, setBounceClass] = useState('');
    const lastScrollTop = useRef(0);

    useEffect(() => {
        if (!isMobile) return;
        const onWindowScroll = () => setScrolled(window.scrollY > SCROLLED_THRESHOLD_PX);
        window.addEventListener('scroll', onWindowScroll, { passive: true });
        return () => window.removeEventListener('scroll', onWindowScroll);
    }, [isMobile]);

    function onListScroll(_event: UIEvent<HTMLElement>) {
        const el = listRef.current;
        if (!el) return;
        const top = el.scrollTop;
        const prev = lastScrollTop.current;
        lastScrollTop.current = top;
        setScrolled(top > SCROLLED_THRESHOLD_PX);
        if (bounceClass !== '') return;
        if (top <= 0 && prev > 0) setBounceClass('animate-bounce-top');
        else if (top + el.clientHeight >= el.scrollHeight - 4 && prev < top) setBounceClass('animate-bounce-bottom');
    }

    return { scrolled, bounceClass, clearBounce: () => setBounceClass(''), onListScroll };
}
