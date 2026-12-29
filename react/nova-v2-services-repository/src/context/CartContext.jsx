import { createContext, useContext, useState } from "react";
import useCartState from "../hooks/useCart";

export const CartContext = createContext(null);

export function CartProvider({ children }) {
    const {
        cart,
        addToCart: addCartItem,
        incrementQuantity,
        decrementQuantity,
        removeFromCart,
        clearCart,
    } = useCartState();

    const [isCartOpen, setIsCartOpen] = useState(false);

    const cartCount = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    function addToCart(product, quantity = 1) {
        addCartItem(product, quantity);
        setIsCartOpen(true);
    }

    function toggleCart() {
        setIsCartOpen((isOpen) => !isOpen);
    }

    function closeCart() {
        setIsCartOpen(false);
    }

    return (
        <CartContext.Provider
            value={{
                cart,
                cartCount,
                addToCart,
                incrementQuantity,
                decrementQuantity,
                removeFromCart,
                clearCart,
                isCartOpen,
                toggleCart,
                closeCart,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);

    if (!context) {
        throw new Error("useCart must be used inside CartProvider");
    }

    return context;
}