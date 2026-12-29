import "./Profile.css";
import { useAuth } from "../../context/AuthContext";
import { Link } from "react-router";
import { useNavigate } from "react-router";
import StatusBadge from "../../components/StatusBadge/StatusBadge";
import { useOrderContext } from "../../context/OrderContext";



function Profile() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const { orders } = useOrderContext();

    const userOrders = orders.filter(
        order => order.customer.email === user.email
    );

    const pendingOrders = userOrders.filter(
        order => !order.status || order.status === "Pending"
    );

    const completedOrders = userOrders.filter(
        order => order.status === "Completed"
    );

    return (
        <main className="profile_page section-padding">
            <div className="container">
                <header className="profile_header">
                    <h1>My Account</h1>
                    <p>Manage your account and orders.</p>
                </header>

                <div className="profile_layout">
                    <aside className="profile_sidebar">
                        <div className="profile_user">
                            <div className="profile_avatar">
                                {user.name
                                    .split(" ")
                                    .map(word => word[0])
                                    .join("")
                                    .toUpperCase()}
                            </div>
                            <h3>{user.name}</h3>
                            <p>{user.email}</p>
                        </div>

                        <nav className="profile_nav">
                            <a href="#overview" className="active">Overview</a>
                            <a href="#orders">My Orders</a>
                            <a href="#details">Personal Information</a>
                            <button type="button" onClick={() => {
                                logout();
                                navigate("/login");
                            }}>
                                Sign Out
                            </button>
                        </nav>
                    </aside>

                    <div className="profile_content">
                        <section id="overview" className="profile_section">
                            <h2>Account Overview</h2>

                            <div className="profile_stats">
                                <div className="profile_stat">
                                    <span>Total Orders</span>
                                    <strong>{userOrders.length}</strong>
                                </div>

                                <div className="profile_stat">
                                    <span>Pending Orders</span>
                                    <strong>{pendingOrders.length}</strong>
                                </div>

                                <div className="profile_stat">
                                    <span>Completed Orders</span>
                                    <strong>{completedOrders.length}</strong>
                                </div>
                            </div>
                        </section>

                        <section id="orders" className="profile_section">
                            <div className="profile_section_header">
                                <h2>Recent Orders</h2>
                                <Link to="/">Continue Shopping</Link>
                            </div>

                            {userOrders.length > 0 ? (
                                <div className="profile_orders">
                                    {userOrders.map(order => (
                                        <div className="profile_order" key={order.id}>
                                            <div className="profile_order_head">
                                                <div>
                                                    <h3>Order #NV-{order.id}</h3>
                                                    <p>
                                                        {new Date(order.createdAt).toLocaleDateString("en-US", {
                                                            day: "numeric",
                                                            month: "short",
                                                            year: "numeric"
                                                        })}
                                                    </p>
                                                </div>

                                                <StatusBadge status={order.status || "Pending"} />
                                            </div>

                                            <ul className="profile_order_items">
                                                {(order.items || []).map(item => (
                                                    <li key={item.id ?? item.name}>
                                                        <span>{item.name}</span>
                                                        <span>× {item.quantity}</span>
                                                    </li>
                                                ))}
                                            </ul>

                                            <div className="profile_order_total">
                                                <span>Total</span>
                                                <strong>${order.total.toFixed(2)}</strong>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="profile_empty">
                                    <p>You have not placed any orders yet.</p>
                                    <Link to="/">Start Shopping</Link>
                                </div>
                            )}
                        </section>

                        <section id="details" className="profile_section">
                            <h2>Personal Information</h2>

                            <div className="profile_details">
                                <div>
                                    <span>Full Name</span>
                                    <p>{user.name}</p>
                                </div>

                                <div>
                                    <span>Email Address</span>
                                    <p>{user.email}</p>
                                </div>

                                <div>
                                    <span>Phone Number</span>
                                    <p>{user.phone || "Not provided"}</p>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </main>
    );
}

export default Profile;
