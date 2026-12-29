import { getCart, saveCart } from "../repositories/cartRepository";

function addToCart(product, quantity = 1) {
    const cart = getCart();

    const existingProduct = cart.find(
        (item) => item.id === product.id
    );

    let updatedCart;

    if (existingProduct) {
        updatedCart = cart.map((item) => {
            if (item.id === product.id) {
                return {
                    ...item,
                    quantity: item.quantity + quantity,
                };
            }

            return item;
        });
    } else {
        updatedCart = [
            ...cart,
            {
                ...product,
                quantity,
            },
        ];
    }

    saveCart(updatedCart);

    return updatedCart;
}

function incrementQuantity(productId) {
    const cart = getCart();

    const updatedCart = cart.map((item) => {
        if (item.id === productId) {
            return {
                ...item,
                quantity: item.quantity + 1,
            };
        }

        return item;
    });

    saveCart(updatedCart);

    return updatedCart;
}

function decrementQuantity(productId) {
    const cart = getCart();

    const updatedCart = cart
        .map((item) => {
            if (item.id === productId) {
                return {
                    ...item,
                    quantity: item.quantity - 1,
                };
            }

            return item;
        })
        .filter((item) => item.quantity > 0);

    saveCart(updatedCart);

    return updatedCart;
}

function removeFromCart(productId) {
    const cart = getCart();

    const updatedCart = cart.filter(
        (item) => item.id !== productId
    );

    saveCart(updatedCart);

    return updatedCart;
}

function clearCart() {
    saveCart([]);

    return [];
}

export default {
    getCart,
    addToCart,
    incrementQuantity,
    decrementQuantity,
    removeFromCart,
    clearCart,
};