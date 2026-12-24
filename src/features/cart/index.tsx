import { useState } from 'react';
import { CartPanel } from './components/cart-panel';
import { MobileCartBar } from './components/mobile-cart-bar';
import { MobileCartSheet } from './components/mobile-cart-sheet';

interface CartProps {
    // panel: desktop sidebar; mobile: fixed bottom bar that opens a cart sheet
    variant: 'panel' | 'mobile';
    onCheckout: () => void;
}

const Cart = ({ variant, onCheckout }: CartProps) => {
    const [sheetOpen, setSheetOpen] = useState(false);

    if (variant === 'panel') return <CartPanel onCheckout={onCheckout} />;

    return (
        <>
            <MobileCartBar onOpenCart={() => setSheetOpen(true)} onCheckout={onCheckout} />
            {sheetOpen && <MobileCartSheet onClose={() => setSheetOpen(false)} onCheckout={onCheckout} />}
        </>
    );
};

export default Cart;
