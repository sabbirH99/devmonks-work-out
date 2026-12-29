import "./Checkout.css";
import { useCart } from "../../context/CartContext";
import { useState } from "react";
import { useNavigate } from "react-router";

import minusIcon from "../../assets/icons/minus.svg";
import plusIcon from "../../assets/icons/plus.svg";
import trashIcon from "../../assets/icons/trash.svg";
import shieldIcon from "../../assets/icons/shield.svg";

function FormField({ label, name, placeholder, type = "text", required }) {
    return (
        <div className="checkout_field">
            <label className="checkout_label" htmlFor={name}>
                {label}
            </label>
            <input
                className="checkout_input"
                id={name}
                name={name}
                type={type}
                placeholder={placeholder}
                required={required ? required : ""}
            />
        </div>
    );
}

function Checkout() {
    const {
        cart,
        removeFromCart,
        incrementQuantity,
        decrementQuantity,
        clearCart
    } = useCart();

    const subtotal = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const [shipping, setShipping] = useState(0);

    const total = subtotal + shipping;

    const navigate = useNavigate();

    function handleSubmit(event) {
        event.preventDefault();
    
        const formData = new FormData(event.target);
        const customerDetails = Object.fromEntries(formData.entries());
    
        // Exclude payment details from saved customer data
        const { cardName, cardNumber, expiry, cvc, ...safeCustomerDetails } = customerDetails;
    
        const order = {
            id: Date.now(),
            customer: safeCustomerDetails,
            items: cart,
            subtotal,
            shipping,
            total,
            status: "Pending",
            createdAt: new Date().toISOString(),
        };
    
        const existingOrders = JSON.parse(
            localStorage.getItem("nova-orders") || "[]"
        );
    
        localStorage.setItem(
            "nova-orders",
            JSON.stringify([...existingOrders, order])
        );
    
        clearCart();
    
        navigate("/order-confirmation");
    }

    return (
        <main className="checkout_page section-padding">
            <div className="container">
                <nav className="checkout_breadcrumb">
                    <span>Home</span>
                    <span>Cart</span>
                    <span className="checkout_breadcrumb_current">Checkout</span>
                </nav>

                <h1 className="checkout_title">Checkout</h1>

                <div className="checkout_columns">
                    <form
                        id="checkout-form"
                        className="checkout_form"
                        onSubmit={handleSubmit}
                    >
                        <section className="checkout_card">
                            <h2 className="checkout_card_title">Contact</h2>
                            <FormField
                                label="Email address"
                                name="email"
                                type="email"
                                placeholder="you@example.com"
                                required
                            />
                        </section>

                        <section className="checkout_card">
                            <h2 className="checkout_card_title">Shipping address</h2>
                            <div className="checkout_row">
                                <FormField label="First name" name="firstName" placeholder="Jane" />
                                <FormField label="Last name" name="lastName" placeholder="Doe" />
                            </div>
                            <FormField
                                label="Address"
                                name="address"
                                placeholder="Street and house number"
                            />
                            <div className="checkout_row">
                                <FormField label="City" name="city" placeholder="City" />
                                <FormField label="Postal code" name="postalCode" placeholder="Postal code" />
                            </div>
                            <div className="checkout_row">
                                <FormField label="Country" name="country" placeholder="Country" />
                                <FormField label="Phone" name="phone" type="tel" placeholder="Phone number" />
                            </div>
                        </section>

                        <section className="checkout_card">
                            <h2 className="checkout_card_title">Delivery method</h2>
                            <div className="checkout_row">
                                <label className="checkout_delivery">
                                    <input
                                        type="radio"
                                        name="delivery"
                                        value="0"
                                        checked={shipping === 0}
                                        onChange={() => setShipping(0)}
                                    />
                                    <span className="checkout_delivery_text">
                                        <span className="checkout_delivery_name">Standard delivery</span>
                                        <span className="checkout_delivery_time">3–5 business days</span>
                                    </span>
                                    <span className="checkout_delivery_price">Free</span>
                                </label>

                                <label className="checkout_delivery">
                                    <input
                                        type="radio"
                                        name="delivery"
                                        value="12"
                                        checked={shipping === 12}
                                        onChange={() => setShipping(12)}
                                    />
                                    <span className="checkout_delivery_text">
                                        <span className="checkout_delivery_name">Express delivery</span>
                                        <span className="checkout_delivery_time">1–2 business days</span>
                                    </span>
                                    <span className="checkout_delivery_price">$12.00</span>
                                </label>
                            </div>
                        </section>

                        <section className="checkout_card">
                            <h2 className="checkout_card_title">Payment</h2>
                            <FormField label="Name on card" name="cardName" placeholder="Jane Doe" />
                            <FormField
                                label="Card number"
                                name="cardNumber"
                                placeholder="1234 5678 9012 3456"
                            />
                            <div className="checkout_row">
                                <FormField label="Expiry date" name="expiry" placeholder="MM / YY" />
                                <FormField label="Security code" name="cvc" placeholder="CVC" />
                            </div>
                        </section>
                    </form>

                    <aside className="checkout_card checkout_summary">
                        <h2 className="checkout_card_title">Order summary</h2>

                        <div className="checkout_items">
                            {cart.map((item) => (
                                <div className="checkout_item" key={item.id}>
                                    <img
                                        className="checkout_item_image"
                                        src={item.image}
                                        alt={item.name}
                                    />

                                    <div className="checkout_item_info">
                                        <h3 className="checkout_item_name">{item.name}</h3>

                                        <div className="checkout_item_counter">
                                            <button
                                                type="button"
                                                onClick={() => decrementQuantity(item.id)}
                                            >
                                                <img src={minusIcon} alt="Decrease quantity" />
                                            </button>

                                            <span>{item.quantity}</span>

                                            <button
                                                type="button"
                                                onClick={() => incrementQuantity(item.id)}
                                            >
                                                <img src={plusIcon} alt="Increase quantity" />
                                            </button>                                        </div>
                                    </div>

                                    <div className="checkout_item_extra">
                                        <span className="checkout_item_price">
                                            ${(item.price * item.quantity).toFixed(2)}
                                        </span>
                                        <img
                                            src={trashIcon}
                                            alt="Remove item"
                                            width="18"
                                            height="18"
                                            onClick={() => removeFromCart(item.id)}
                                            style={{ cursor: "pointer" }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="checkout_promo">
                            <input
                                className="checkout_input"
                                type="text"
                                placeholder="Enter code"
                                aria-label="Promo code"
                            />
                            <button type="button" className="checkout_apply">Apply</button>
                        </div>

                        <div className="checkout_totals">
                            <div className="checkout_totals_row">
                                <span className="checkout_muted">Subtotal</span>
                                <span>${subtotal.toFixed(2)}</span>
                            </div>
                            <div className="checkout_totals_row">
                                <span className="checkout_muted">Shipping</span>
                                <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
                            </div>
                            <div className="checkout_totals_row checkout_totals_total">
                                <span>Total</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                        </div>

                        <button type="submit" form="checkout-form" className="checkout_submit">
                            Place Order
                        </button>

                        <p className="checkout_secure">
                            <img src={shieldIcon} alt="" width="16" height="16" />
                            Your card details are encrypted
                        </p>
                    </aside>
                </div>
            </div>
        </main>
    );
}

export default Checkout;
