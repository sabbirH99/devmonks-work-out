import "./OrderConfirmation.css";
import { Link } from "react-router";
import checkIcon from "../../assets/icons/check.svg";
import headphones from "../../assets/images/products/headphones.jpg";
import sneakers from "../../assets/images/products/sneakers.jpg";
import wallet from "../../assets/images/products/wallet.jpg";

function OrderConfirmation() {
    const orders = JSON.parse(
        localStorage.getItem("nova-orders") || "[]"
    );

    const order = orders[orders.length - 1];

    if (!order) {
        return (
            <main className="oc_page section-padding">
                <div className="container">
                    <div className="oc_empty">
                        <h1 className="oc_title">No order found</h1>
                        <Link to="/" className="oc_button oc_button_primary">
                            Continue shopping
                        </Link>
                    </div>
                </div>
            </main>
        );
    }

    return (
        <main className="oc_page section-padding">
            <div className="container">
                <header className="oc_header">
                    <div className="oc_success_icon">
                        <img src={checkIcon} alt="" width="40" height="40" />
                    </div>
                    <h1 className="oc_title">Order confirmed</h1>
                    <p className="oc_message">
                        Thank you, {order.customer.firstName}. Your order confirmation details are below.
                    </p>
                    <div className="oc_meta">
                        <div className="oc_meta_item">
                            <span className="oc_meta_label">Order number</span>
                            <span className="oc_meta_value">#NV-{order.id}</span>
                        </div>
                        <div className="oc_meta_item">
                            <span className="oc_meta_label">Order date</span>
                            <span className="oc_meta_value">{new Date(order.createdAt).toLocaleDateString("en-US", {
                                day: "numeric",
                                month: "short",
                                year: "numeric"
                            })}</span>
                        </div>
                        <div className="oc_meta_item">
                            <span className="oc_meta_label">Order total</span>
                            <span className="oc_meta_value">${order.total.toFixed(2)}</span>
                        </div>
                        <div className="oc_meta_item">
                            <span className="oc_meta_label">Payment status</span>
                            <span className="oc_meta_value oc_meta_paid">Paid</span>
                        </div>
                    </div>
                </header>

                <div className="oc_columns">
                    <section className="oc_card oc_items_card">
                        <h2 className="oc_card_title">Items in your order</h2>

                        <div className="oc_items">
                            {order.items.map((item) => (
                                <div className="oc_item" key={item.id}>
                                    <img
                                        className="oc_item_image"
                                        src={item.image}
                                        alt={item.name}
                                    />

                                    <div className="oc_item_info">
                                        <h3 className="oc_item_name">{item.name}</h3>
                                        <p className="oc_item_variant">
                                            Qty {item.quantity}
                                        </p>
                                    </div>

                                    <span className="oc_item_price">
                                        ${(item.price * item.quantity).toFixed(2)}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <div className="oc_totals">
                            <div className="oc_totals_row">
                                <span className="oc_muted">Subtotal</span>
                                <span>${order.subtotal.toFixed(2)}</span>
                            </div>

                            <div className="oc_totals_row">
                                <span className="oc_muted">Shipping</span>
                                <span>
                                    {order.shipping === 0
                                        ? "Free"
                                        : `$${order.shipping.toFixed(2)}`}
                                </span>
                            </div>

                            <div className="oc_totals_row">
                                <span className="oc_muted">Discount</span>
                                <span>$0.00</span>
                            </div>

                            <div className="oc_totals_row oc_totals_total">
                                <span>Total paid</span>
                                <span>${order.total.toFixed(2)}</span>
                            </div>
                        </div>
                    </section>

                    <div className="oc_details">
                        <section className="oc_card oc_detail_card">
                            <h2 className="oc_card_title">Contact</h2>
                            <p>{order.customer.email}</p>
                            <p>{order.customer.phone}</p>
                        </section>

                        <section className="oc_card oc_detail_card">
                            <h2 className="oc_card_title">Shipping address</h2>
                            <p>
                                {order.customer.firstName} {order.customer.lastName}
                            </p>
                            <p>{order.customer.address}</p>
                            <p>
                                {order.customer.city}, {order.customer.postalCode}
                            </p>
                            <p>{order.customer.country}</p>
                        </section>

                        <section className="oc_card oc_detail_card">
                            <h2 className="oc_card_title">Delivery method</h2>
                            <p>
                                {order.shipping === 0
                                    ? "Standard delivery · Free"
                                    : "Express delivery · $12.00"}
                            </p>
                            <p>
                                {order.shipping === 0
                                    ? "3–5 business days"
                                    : "1–2 business days"}
                            </p>
                        </section>

                        <section className="oc_card oc_detail_card">
                            <h2 className="oc_card_title">Payment</h2>
                            <p>Card payment</p>
                            <p>Payment status: Paid</p>
                        </section>
                    </div>
                </div>

                <div className="oc_actions">
                    <Link to="/" className="oc_button oc_button_primary">
                        Continue shopping
                    </Link>
                    <button type="button" className="oc_button oc_button_secondary">
                        Print receipt
                    </button>
                </div>
            </div>
        </main>
    );
}

export default OrderConfirmation;
