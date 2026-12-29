import { useState } from "react";
import cartService from "../services/cartService";

function useCartState() {
    const [cart, setCart] = useState(() => {
        return cartService.getCart();
    });

    function addToCart(product, quantity = 1) {
        const updatedCart = cartService.addToCart(product, quantity);
        setCart(updatedCart);
    }

    function incrementQuantity(productId) {
        const updatedCart = cartService.incrementQuantity(productId);
        setCart(updatedCart);
    }

    function decrementQuantity(productId) {
        const updatedCart = cartService.decrementQuantity(productId);
        setCart(updatedCart);
    }

    function removeFromCart(productId) {
        const updatedCart = cartService.removeFromCart(productId);
        setCart(updatedCart);
    }

    function clearCart() {
        const updatedCart = cartService.clearCart();
        setCart(updatedCart);
    }

    return {
        cart,
        addToCart,
        incrementQuantity,
        decrementQuantity,
        removeFromCart,
        clearCart,
    };
}

export default useCartState;