import "./Navbar.css";
import logo from "../../assets/logo/nova-logo.svg";
import search from "../../assets/icons/search.svg";
import cartIcon from "../../assets/icons/cart.svg";
import userIcon from "../../assets/icons/user.svg";
import Cart from "../Cart/Cart";
import { useCart } from "../../context/CartContext";
import { Link } from "react-router";
import { useEffect, useRef } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router";


function Navbar() {
    const {
        isCartOpen,
        toggleCart,
        cartCount,
        closeCart
    } = useCart();

    const cartRef = useRef(null);


    useEffect(() => {
        if (!isCartOpen) return;

        function handleClickOutside(event) {
            if (
                cartRef.current &&
                !cartRef.current.contains(event.target)
            ) {
                closeCart();
            }
        }

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isCartOpen, closeCart]);

    const { user } = useAuth();
    const navigate = useNavigate();

    function handleUserClick() {
        if (user) {
            navigate("/profile");
        } else {
            navigate("/login");
        }
    }

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to={"/"} className="navbar-logo"><img src={logo} alt="" /></Link>


                <ul className="navbar-list">

                    <li className="navbar-item">
                        <Link to={"/"} className="navbar-link">Home</Link>
                    </li>
                    <li className="navbar-item"><a href="#" className="navbar-link">About</a></li>
                    <li className="navbar-item"><a href="#" className="navbar-link">Categories</a></li>
                    <li className="navbar-item"><a href="#" className="navbar-link">Shop</a></li>
                </ul>

                <div className="navbar_control">
                    <div className="navbar_search_wrapper">
                        <button className="navbar_search-toggle"><img src={search} alt="" /></button>
                    </div>
                    <div className="navbar_cart_wrapper" ref={cartRef}>
                        <button className="cart_toggle" onClick={toggleCart}>
                            <img src={cartIcon} alt="" />
                            <span className="cart_count">{cartCount}</span>
                        </button>
                        <div className={`cart-dropdown ${isCartOpen ? "is-open" : ""}`}>
                            <Cart />
                        </div>
                    </div>
                    <div className="navbar_user_wrapper">
                        <button className="navbar_user_toggle" onClick={handleUserClick}>
                            <img src={userIcon} alt="" />
                        </button>
                    </div>

                </div>
            </div>
        </nav>
    )
}

export default Navbar;