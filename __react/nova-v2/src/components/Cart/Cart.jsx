import { Link } from "react-router";
import CartItem from "./CartItem";
import closeIcon from "../../assets/icons/close.svg";
import "./Cart.css";
import { useCart } from "../../context/CartContext";

function Cart() {
    const {
        cart,
        closeCart,
        cartCount,
        incrementQuantity,
        decrementQuantity,
        removeFromCart
    } = useCart();
    const subtotal = cart.reduce(
        (total, item) => total + (item.price * item.quantity),
        0
    );
    const shipping = 0;
    const total = subtotal + shipping;

    return (
        <div className="cart-wrapper">
            <div className="cart-header">
                <div className="cart-header_heading">
                    <h2 className="cart-header_title">Your cart</h2>
                    <span className="cart-header_count">
                        {cartCount} items
                    </span>
                </div>
                <button
                    className="cart-header_close"
                    onClick={closeCart}
                >
                    <img src={closeIcon} alt="" />
                </button>
            </div>

            <div className="cart-list">
                {cart.length === 0 ? (
                    <div className="cart-empty">
                        <p>Your cart is empty</p>
                        <span>Looks like you have not added anything yet.</span>
                        <Link to="/#products" className="cart-empty_button" onClick={closeCart}>
                            Start shopping
                        </Link>
                    </div>
                ) : (
                    cart.map((item) => (
                        <CartItem
                            key={item.id}
                            item={item}
                        />
                    ))
                )}
            </div>

            <div className="cart-subtotal">
                <span className="text-muted">Subtotal</span>
                <span className="cart-pricing-subtotal">${subtotal.toFixed(2)}</span>
            </div>
            <div className="cart-shipping">
                <span className="text-muted">Shipping</span>
                <span className="cart-shipping_price">{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
            </div>
            <div className="cart-total">
                <span className="text-bold-large">Total</span>
                <span className="cart-pricing-total">${total.toFixed(2)}</span>
            </div>
            <Link to="/checkout" className="cart_checkout-button" onClick={closeCart}>
                Checkout
            </Link>
        </div>
    )
}

export default Cart;