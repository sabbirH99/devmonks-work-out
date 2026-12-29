import "./Admin.css";
import StatusBadge from "../../components/StatusBadge/StatusBadge";
import { useProductContext } from "../../context/ProductContext";
import { useCategoryContext } from "../../context/CategoryContext";
import { useOrderContext } from "../../context/OrderContext";
import { useAuth } from "../../context/AuthContext";

function formatDate(value) {
    return new Date(value).toLocaleDateString("en-US", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
}

function Admin() {
    const { products, addProduct } = useProductContext();
    const { categories } = useCategoryContext();
    const { orders, updateOrderStatus } = useOrderContext();
    const { users } = useAuth();

    const orderStatuses = ["Pending", "Processing", "Shipped", "Completed", "Cancelled"];
    
    function handleOrderStatus(event, id) {
        updateOrderStatus(id, event.target.value);
    }

    function addNewProducts(e) {
        e.preventDefault();
        const formData = new FormData(e.target);

        const newProduct = {
            name: formData.get("name"),
            price: Number(formData.get("price")),
            originalPrice: formData.get("originalPrice")
                ? Number(formData.get("originalPrice"))
                : null,
            rating: Number(formData.get("rating")),
            reviews: Number(formData.get("reviews")),
            inStock: formData.get("inStock") === "true",
            category: formData.get("category"),
            image: formData.get("image"),
            description: formData.get("description"),
        };

        addProduct(newProduct);
        e.target.reset();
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

                    <form className="admin_form" action=""
                        onSubmit={addNewProducts}
                    >
                        <div className="admin_field">
                            <label htmlFor="product-name">Product name</label>
                            <input id="product-name" name="name" type="text" placeholder="e.g. Aero Wireless Headphones" />
                        </div>

                        <div className="admin_field">
                            <label htmlFor="product-price">Current price</label>
                            <input id="product-price" name="price" type="number" min="0" step="0.01" placeholder="0.00" />
                        </div>

                        <div className="admin_field">
                            <label htmlFor="product-original-price">Original price</label>
                            <input id="product-original-price" name="originalPrice" type="number" min="0" step="0.01" placeholder="0.00 (optional)" />
                        </div>

                        <div className="admin_field">
                            <label htmlFor="product-rating">Rating</label>
                            <input id="product-rating" name="rating" type="number" min="0" max="5" step="0.1" placeholder="0.0" />
                        </div>

                        <div className="admin_field">
                            <label htmlFor="product-reviews">Review count</label>
                            <input id="product-reviews" name="reviews" type="number" min="0" step="1" placeholder="0" />
                        </div>

                        <div className="admin_field">
                            <label htmlFor="product-stock">Stock status</label>
                            <select id="product-stock" name="inStock" defaultValue="true">
                                <option value="true">In stock</option>
                                <option value="false">Out of stock</option>
                            </select>
                        </div>

                        <div className="admin_field">
                            <label htmlFor="product-category">Category</label>
                            <select id="product-category" name="category" defaultValue="">
                                <option value="" disabled>Select a category</option>
                                {categories.map(category => (
                                    <option key={category.id} value={category.name}>{category.name}</option>
                                ))}
                            </select>
                        </div>

                        <div className="admin_field">
                            <label htmlFor="product-image">Image URL</label>
                            <input id="product-image" name="image" type="url" placeholder="https://example.com/image.jpg" />
                        </div>

                        <div className="admin_field admin_field--full">
                            <label htmlFor="product-description">Description</label>
                            <textarea id="product-description" name="description" rows="4" placeholder="Short product description"></textarea>
                        </div>

                        <div className="admin_actions">
                            <button
                                type="submit"
                                className="admin_button"
                            >Add Product</button>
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

                    {orders.length > 0 ? (
                        <div className="admin_table_wrap">
                            <table className="admin_table">
                                <thead>
                                    <tr>
                                        <th>Order ID</th>
                                        <th>Customer</th>
                                        <th>Date</th>
                                        <th>Total</th>
                                        <th>Status</th>
                                        <th>Update status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {orders.map(order => (
                                        <tr key={`${order.id}`}>
                                            <td data-label="Order ID">#NV-{order.id}</td>
                                            <td data-label="Customer">{order.customer.firstName} {order.customer.lastName}</td>
                                            <td data-label="Date">{formatDate(order.createdAt)}</td>
                                            <td data-label="Total">${(order.total.toFixed(2))}</td>
                                            <td data-label="Status">
                                                <StatusBadge status={order.status || "Pending"} />
                                            </td>
                                            <td data-label="Update status">
                                                <select
                                                    className="admin_status_select"
                                                    value={order.status || "Pending"}
                                                    aria-label={`Status for order NV-${order.id}`}
                                                    onChange={(e) => handleOrderStatus(e, order.id)}
                                                >
                                                    {orderStatuses.map(status => (
                                                        <option key={status} value={status}>{status}</option>
                                                    ))}
                                                </select>
                                            </td>
                                        </tr>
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

                    {users.length > 0 ? (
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
                                    {users.map(user => (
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
