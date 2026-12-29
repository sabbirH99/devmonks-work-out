import "./Admin.css";
import StatusBadge from "../../components/StatusBadge/StatusBadge";
import { useState } from "react";

function formatDate(value) {
    return new Date(value).toLocaleDateString("en-US", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
}

function Admin() {
    const products = JSON.parse(localStorage.getItem("nova-products") || "[]");
    const categories = JSON.parse(localStorage.getItem("nova-categories") || "[]");
    const allUsers = JSON.parse(localStorage.getItem("nova-users") || "[]");
    const allOrders = JSON.parse(localStorage.getItem("nova-orders") || "[]");

    const orderStatuses = ["Pending", "Processing", "Shipped", "Completed", "Cancelled"];

    const [orderStatusess, setOrderStatusess] = useState(() => {
        return allOrders.map((order) => ({
            id: order.id,
            status: order.status
        }))
    });


    function handleOrderStatus(e, id) {
        //#
        setOrderStatusess(orderStatusess.map(item =>
            item.id === id
                ? { ...item, status: e.target.value }
                : item
        ));

        //#
        const updatedOrders = allOrders.map(order =>
            order.id === id
                ? { ...order, status: e.target.value }
                : order
        );
        
        localStorage.setItem("nova-orders", JSON.stringify(updatedOrders));
    }

    return (
        <main className="admin_page section-padding">
            <div className="container">
                <header className="admin_header">
                    <h1>Admin Panel</h1>
                    <p>Manage products, orders and users.</p>
                </header>

                <nav className="admin_tabs" aria-label="Admin sections">
                    <a href="#add-products" className="active">Add Products</a>
                    <a href="#orders">Orders</a>
                    <a href="#users">Users</a>
                </nav>

                <section id="add-products" className="admin_section">
                    <h2>Add Products</h2>

                    <form className="admin_form">
                        <div className="admin_field">
                            <label htmlFor="product-name">Product name</label>
                            <input id="product-name" type="text" placeholder="e.g. Aero Wireless Headphones" />
                        </div>

                        <div className="admin_field">
                            <label htmlFor="product-price">Price</label>
                            <input id="product-price" type="number" min="0" step="0.01" placeholder="0.00" />
                        </div>

                        <div className="admin_field">
                            <label htmlFor="product-category">Category</label>
                            <select id="product-category" defaultValue="">
                                <option value="" disabled>Select a category</option>
                                {categories.map(category => (
                                    <option key={category.id} value={category.name}>{category.name}</option>
                                ))}
                            </select>
                        </div>

                        <div className="admin_field">
                            <label htmlFor="product-image">Image URL</label>
                            <input id="product-image" type="url" placeholder="https://example.com/image.jpg" />
                        </div>

                        <div className="admin_field admin_field--full">
                            <label htmlFor="product-description">Description</label>
                            <textarea id="product-description" rows="4" placeholder="Short product description"></textarea>
                        </div>

                        <div className="admin_actions">
                            <button type="button" className="admin_button">Add Product</button>
                        </div>
                    </form>

                    <div className="admin_subsection">
                        <h3>Existing Products</h3>

                        {products.length > 0 ? (
                            <div className="admin_table_wrap">
                                <table className="admin_table">
                                    <thead>
                                        <tr>
                                            <th>Product</th>
                                            <th>Category</th>
                                            <th>Price</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {products.map(product => (
                                            <tr key={product.id}>
                                                <td>
                                                    <div className="admin_product">
                                                        <img src={product.image} alt="" />
                                                        <span>{product.name}</span>
                                                    </div>
                                                </td>
                                                <td>{product.category}</td>
                                                <td>${product.price.toFixed(2)}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div className="admin_empty">
                                <p>No products yet.</p>
                            </div>
                        )}
                    </div>
                </section>

                <section id="orders" className="admin_section">
                    <h2>Orders</h2>

                    {allOrders.length > 0 ? (
                        <div className="admin_table_wrap">
                            <table className="admin_table">
                                <thead>
                                    <tr>
                                        <th>Order ID</th>
                                        <th>Item</th>
                                        <th>Quantity</th>
                                        <th>Customer</th>
                                        <th>Date</th>
                                        <th>Total</th>
                                        <th>Status</th>
                                        <th>Update status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {allOrders.map(order => (
                                        order.items.map(item => (
                                            <tr key={`${order.id}-${item.id}`}>
                                                <td data-label="Order ID">#NV-{order.id}</td>
                                                <td data-label="Order ID">{item.name}</td>
                                                <td data-label="Order ID">{item.quantity}</td>
                                                <td data-label="Customer">{order.customer.firstName} {order.customer.lastName}</td>
                                                <td data-label="Date">{formatDate(order.createdAt)}</td>
                                                <td data-label="Total">${((item.price * item.quantity).toFixed(2))}</td>
                                                <td data-label="Status">
                                                    <StatusBadge status={
                                                        (() => {
                                                            let status;
                                                            orderStatusess.find(item => {
                                                                if (item.id === order.id) {
                                                                    status = item.status;
                                                                }
                                                            });
                                                            return status;
                                                        })()
                                                    } />
                                                </td>
                                                <td data-label="Update status">
                                                    <select
                                                        className="admin_status_select"
                                                        defaultValue={order.status}
                                                        aria-label={`Status for order NV-${order.id}`}
                                                        onChange={(e) => handleOrderStatus(e, order.id)}
                                                    >
                                                        {orderStatuses.map(status => (
                                                            <option key={status} value={status}>{status}</option>
                                                        ))}
                                                    </select>
                                                </td>
                                            </tr>
                                        ))
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className="admin_empty">
                            <p>No orders have been placed yet.</p>
                        </div>
                    )}
                </section>

                <section id="users" className="admin_section">
                    <h2>Users</h2>

                    {allUsers.length > 0 ? (
                        <div className="admin_table_wrap">
                            <table className="admin_table">
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Email</th>
                                        <th>Registered</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {allUsers.map(user => (
                                        <tr key={user.id}>
                                            <td data-label="Name">{user.name}</td>
                                            <td data-label="Email">{user.email}</td>
                                            <td data-label="Registered">{formatDate(user.createdAt)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className="admin_empty">
                            <p>No registered users yet.</p>
                        </div>
                    )}
                </section>
            </div>
        </main>
    );
}

export default Admin;
