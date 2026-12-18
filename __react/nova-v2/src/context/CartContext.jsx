import { createContext, useContext, useState, useEffect } from "react";

export const CartContext = createContext(null);

export function CartProvider({ children }) {
    const [cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem("nova-cart");
        return savedCart ? JSON.parse(savedCart) : [];
    });

    useEffect(() => {
        localStorage.setItem("nova-cart", JSON.stringify(cart));
    }, [cart]);
    
    const [isCartOpen, setIsCartOpen] = useState(false);
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    function addToCart(product, quantity = 1) {
        setCart((prevCart) => {
            const existingProduct = prevCart.find(
                (item) => item.id === product.id
            );

            if (existingProduct) {
                return prevCart.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                );
            }

            
            return [
                ...prevCart,
                { ...product, quantity }
            ];
        });

        setIsCartOpen(true);
    }

    function toggleCart() {
        setIsCartOpen((prev) => !prev);
    }

    function closeCart() {
        setIsCartOpen(false);
    }

    function incrementQuantity(productId) {
        setCart((prevCart) =>
            prevCart.map((item) =>
                item.id === productId
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        );
    }

    function decrementQuantity(productId) {
        setCart((prevCart) =>
            prevCart.map((item) =>
                item.id === productId
                    ? { ...item, quantity: item.quantity - 1 }
                    : item
            ).filter((item) => item.quantity > 0)
        );
    }

    function removeFromCart(productId) {
        setCart((prevCart) =>
            prevCart.filter((item) => item.id !== productId)
        );
    }

    function clearCart() {
        setCart([]);
    }

    return (
        <CartContext.Provider
            value={{
                cart,
                isCartOpen,
                cartCount,
                addToCart,
                toggleCart,
                closeCart,
                incrementQuantity,
                decrementQuantity,
                removeFromCart,
                clearCart
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);

    if (context === null) {
        throw new Error("useCart must be used inside CartProvider");
    }

    return context;
}