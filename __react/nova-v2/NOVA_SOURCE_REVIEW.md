# Nova v2 Source Review

Branch: `feat/nova-v2`. Generated verbatim from the source files; nothing modified.

Excluded: CSS, images, SVGs, node_modules, build output, package-lock.json, `.claude/`.

Note: no custom hooks, services, or utility modules exist in this project. No `.env` file, no `.json` files under `src/`. Persistence is via localStorage (see `context/` and `data/`).

## Folder structure of `src/` (all files, including excluded types)

```
src/App.jsx
src/assets/icons/arrow-right.svg
src/assets/icons/cart.svg
src/assets/icons/check.svg
src/assets/icons/close.svg
src/assets/icons/facebook.svg
src/assets/icons/instagram.svg
src/assets/icons/minus.svg
src/assets/icons/plus.svg
src/assets/icons/reload.svg
src/assets/icons/returns.svg
src/assets/icons/search.svg
src/assets/icons/shield.svg
src/assets/icons/support.svg
src/assets/icons/trash.svg
src/assets/icons/truck.svg
src/assets/icons/user.svg
src/assets/icons/x.svg
src/assets/icons/youtube.svg
src/assets/images/README.md
src/assets/images/banner/banner.jpg
src/assets/images/categories/accessories.jpg
src/assets/images/categories/electronics.jpg
src/assets/images/categories/fashion.jpg
src/assets/images/categories/gaming.jpg
src/assets/images/categories/home-living.jpg
src/assets/images/categories/lifestyle.jpg
src/assets/images/hero/hero.jpg
src/assets/images/products/backpack.jpg
src/assets/images/products/headphones.jpg
src/assets/images/products/jacket.jpg
src/assets/images/products/lamp.jpg
src/assets/images/products/smartwatch.jpg
src/assets/images/products/sneakers.jpg
src/assets/images/products/speaker.jpg
src/assets/images/products/wallet.jpg
src/assets/logo/nova-logo-on-dark.svg
src/assets/logo/nova-logo-on-light.svg
src/assets/logo/nova-logo.svg
src/components/Cart/Cart.css
src/components/Cart/Cart.jsx
src/components/Cart/CartItem.jsx
src/components/Categories/Categories.css
src/components/Categories/Categories.jsx
src/components/Categories/CategoryCard.jsx
src/components/Footer/Footer.css
src/components/Footer/Footer.jsx
src/components/Hero/Hero.css
src/components/Hero/Hero.jsx
src/components/LocaleStorageInit/LocaleStorageInit.css
src/components/LocaleStorageInit/LocaleStorageInit.jsx
src/components/Navbar/Navbar.css
src/components/Navbar/Navbar.jsx
src/components/Products/Product.css
src/components/Products/ProductCard.jsx
src/components/Products/Products.jsx
src/components/Products/Rating.jsx
src/components/Products/Star.jsx
src/components/SectionHeader/SectionHeader.css
src/components/SectionHeader/SectionHeader.jsx
src/components/StatusBadge/StatusBadge.css
src/components/StatusBadge/StatusBadge.jsx
src/context/AuthContext.jsx
src/context/CartContext.jsx
src/data/categories.js
src/data/mockAdmin.js
src/data/products.js
src/index.css
src/main.jsx
src/pages/Admin/Admin.css
src/pages/Admin/Admin.jsx
src/pages/Checkout/Checkout.css
src/pages/Checkout/Checkout.jsx
src/pages/Home/Home.css
src/pages/Home/Home.jsx
src/pages/OrderConfirmation/OrderConfirmation.css
src/pages/OrderConfirmation/OrderConfirmation.jsx
src/pages/ProductDetails/ProductDetails.css
src/pages/ProductDetails/ProductDetails.jsx
src/pages/Profile/Profile.css
src/pages/Profile/Profile.jsx
src/pages/SignIn/SignIn.css
src/pages/SignIn/SignIn.jsx
src/pages/SignUp/SignUp.css
src/pages/SignUp/SignUp.jsx
```

## Included files

- `package.json`
- `vite.config.js`
- `eslint.config.js`
- `index.html`
- `src/App.jsx`
- `src/components/Cart/Cart.jsx`
- `src/components/Cart/CartItem.jsx`
- `src/components/Categories/Categories.jsx`
- `src/components/Categories/CategoryCard.jsx`
- `src/components/Footer/Footer.jsx`
- `src/components/Hero/Hero.jsx`
- `src/components/LocaleStorageInit/LocaleStorageInit.jsx`
- `src/components/Navbar/Navbar.jsx`
- `src/components/Products/ProductCard.jsx`
- `src/components/Products/Products.jsx`
- `src/components/Products/Rating.jsx`
- `src/components/Products/Star.jsx`
- `src/components/SectionHeader/SectionHeader.jsx`
- `src/components/StatusBadge/StatusBadge.jsx`
- `src/context/AuthContext.jsx`
- `src/context/CartContext.jsx`
- `src/data/categories.js`
- `src/data/mockAdmin.js`
- `src/data/products.js`
- `src/main.jsx`
- `src/pages/Admin/Admin.jsx`
- `src/pages/Checkout/Checkout.jsx`
- `src/pages/Home/Home.jsx`
- `src/pages/OrderConfirmation/OrderConfirmation.jsx`
- `src/pages/ProductDetails/ProductDetails.jsx`
- `src/pages/Profile/Profile.jsx`
- `src/pages/SignIn/SignIn.jsx`
- `src/pages/SignUp/SignUp.jsx`

---

## `package.json`

```json
{
  "name": "react-starter-template",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^19.3.1",
    "react-dom": "^19.3.1",
    "react-router": "^7.18.7"
  },
  "devDependencies": {
    "@eslint/js": "^9.39.5",
    "@vitejs/plugin-react": "^6.1.2",
    "eslint": "^9.39.5",
    "eslint-plugin-react": "^7.37.5",
    "eslint-plugin-react-hooks": "^7.1.1",
    "globals": "^17.13.0",
    "vite": "^8.3.5"
  }
}
```

---

## `vite.config.js`

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
```

---

## `eslint.config.js`

```js
import js from '@eslint/js'
import globals from 'globals'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'

export default [
  { ignores: ['dist'] },
  js.configs.recommended,
  react.configs.flat.recommended,
  react.configs.flat['jsx-runtime'],
  reactHooks.configs.flat.recommended,
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    settings: { react: { version: 'detect' } },
    rules: {
      'react/prop-types': 'off',
    },
  },
  {
    files: ['*.config.js'],
    languageOptions: { globals: globals.node },
  },
]
```

---

## `index.html`

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>React Starter</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

---

## `src/App.jsx`

```jsx
import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Home from "./pages/Home/Home";
import ProductDetails from "./pages/ProductDetails/ProductDetails";
import Checkout from "./pages/Checkout/Checkout";
import OrderConfirmation from "./pages/OrderConfirmation/OrderConfirmation";
import SignIn from "./pages/SignIn/SignIn";
import SignUp from "./pages/SignUp/SignUp";
import Profile from "./pages/Profile/Profile";
import Admin from "./pages/Admin/Admin";
import LocaleStorageInit from "./components/LocaleStorageInit/LocaleStorageInit";

function App() {
    const location = useLocation();

    useEffect(() => {
        if (!location.hash) {
            window.scrollTo(0, 0);
        }
    }, [location.pathname]);

    return (
        <>
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route
                    path="/products/:slug"
                    element={<ProductDetails />}
                />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/order-confirmation" element={<OrderConfirmation />} />
                <Route path="/login" element={<SignIn />} />
                <Route path="/register" element={<SignUp />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/admin" element={<Admin />} />
            </Routes>

            <Footer />
            <LocaleStorageInit />
        </>
    );
}

export default App;
```

---

## `src/components/Cart/Cart.jsx`

```jsx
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
```

---

## `src/components/Cart/CartItem.jsx`

```jsx
import { useCart } from "../../context/CartContext";

function CartItem({ item }) {
    const {
        incrementQuantity,
        decrementQuantity,
        removeFromCart
    } = useCart();
    
    return (
        <div className="cart-item">
            <div className="image-wrapper">
                <img src={item.image} alt="" className="cart-image" />
            </div>
            <div className="cart-item_details">
                <h3 className="cart-item_title">
                    {item.name}
                </h3>
                <div className="cart-item_counter">
                    <button className="cart-item_decrement"
                        onClick={() => decrementQuantity(item.id)}
                    >-</button>
                    <span>{item.quantity}</span>
                    <button className="cart-item_increment"
                        onClick={() => incrementQuantity(item.id)}
                    >+</button>
                </div>
            </div>

            <div className="cart-item_extra">
                <div className="cart-item_pricing">${item.price}</div>
                <button
                    className="cart-item_remove"
                    onClick={() => removeFromCart(item.id)}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
                        <path d="M2.25 4.5H15.75" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
                        <path d="M14.25 4.5V15C14.25 15.3978 14.092 15.7794 13.8107 16.0607C13.5294 16.342 13.1478 16.5 12.75 16.5H5.25C4.85218 16.5 4.47064 16.342 4.18934 16.0607C3.90804 15.7794 3.75 15.3978 3.75 15V4.5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="#94A3B8" />
                        <path d="M6 4.5V3C6 2.60218 6.15804 2.22064 6.43934 1.93934C6.72064 1.65804 7.10218 1.5 7.5 1.5H10.5C10.8978 1.5 11.2794 1.65804 11.5607 1.93934C11.842 2.22064 12 2.60218 12 3V4.5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="#94A3B8" />
                    </svg>
                </button>
            </div>
        </div>
    );
}

export default CartItem;
```

---

## `src/components/Categories/Categories.jsx`

```jsx
import SectionHeader from "../SectionHeader/SectionHeader";
import CategoryCard from "./CategoryCard";
import "./Categories.css";

function Categories() {
    const categories = JSON.parse(localStorage.getItem("nova-categories") || "[]")

    return (
        <section className="section-categories">
            <div className="section-padding">
                <div className="container">
                    <SectionHeader
                        eyebrow={"Browse"}
                        headingText={"Shop by category"}
                        headingTag={"h2"}
                        buttonText={"View all categories"}
                        buttonAnchor={"#"}
                    />

                    <div className="category-card_wrapper">
                        {
                            categories.map((category) => {
                                return (
                                    <CategoryCard
                                        key={category.id}
                                        category={category}
                                    />
                                )
                            })
                        }
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Categories;
```

---

## `src/components/Categories/CategoryCard.jsx`

```jsx
import arrow from "../../assets/icons/arrow-right.svg";

function CategoryCard({ category }) {
    return (
        <div className="category-card">
            <img src={category.image} alt="" />
            <div className="category-details">
                <h3 className="category-title">
                    {category.name}
                </h3>

                <span className="category-card_arrow">
                    <img src={arrow} alt="" />
                </span>
            </div>
        </div>
    )
}

export default CategoryCard;
```

---

## `src/components/Footer/Footer.jsx`

```jsx
import "./Footer.css";
import { Link } from "react-router";
import logo from "../../assets/logo/nova-logo-on-dark.svg";
import instagramIcon from "../../assets/icons/instagram.svg";
import xIcon from "../../assets/icons/x.svg";
import facebookIcon from "../../assets/icons/facebook.svg";
import youtubeIcon from "../../assets/icons/youtube.svg";

function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer_top">
                    <div className="footer_brand">
                        <Link to="/" className="footer_logo">
                            <img src={logo} alt="NOVA" />
                        </Link>
                        <p className="footer_description">
                            Modern essentials for everyday life. Thoughtfully designed products,
                            delivered fast and backed by people who care.
                        </p>
                        <div className="footer_social">
                            <a href="#" className="footer_social_link" aria-label="Instagram">
                                <img src={instagramIcon} alt="" width="18" height="18" />
                            </a>
                            <a href="#" className="footer_social_link" aria-label="X">
                                <img src={xIcon} alt="" width="18" height="18" />
                            </a>
                            <a href="#" className="footer_social_link" aria-label="Facebook">
                                <img src={facebookIcon} alt="" width="18" height="18" />
                            </a>
                            <a href="#" className="footer_social_link" aria-label="YouTube">
                                <img src={youtubeIcon} alt="" width="18" height="18" />
                            </a>
                        </div>
                    </div>

                    <div className="footer_columns">
                        <div className="footer_column">
                            <h3 className="footer_column_title">Shop</h3>
                            <ul className="footer_list">
                                <li><a href="#">New Arrivals</a></li>
                                <li><a href="#">Best Sellers</a></li>
                                <li><a href="#">Sale</a></li>
                                <li><a href="#">Gift Cards</a></li>
                            </ul>
                        </div>

                        <div className="footer_column">
                            <h3 className="footer_column_title">Company</h3>
                            <ul className="footer_list">
                                <li><a href="#">About NOVA</a></li>
                                <li><a href="#">Careers</a></li>
                                <li><a href="#">Journal</a></li>
                                <li><a href="#">Press</a></li>
                            </ul>
                        </div>

                        <div className="footer_column">
                            <h3 className="footer_column_title">Support</h3>
                            <ul className="footer_list">
                                <li><a href="#">Help Center</a></li>
                                <li><a href="#">Shipping Info</a></li>
                                <li><a href="#">Returns</a></li>
                                <li><a href="#">Contact Us</a></li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="footer_bottom">
                    <p>© 2026 NOVA Store. All rights reserved.</p>
                    <ul className="footer_legal">
                        <li><a href="#">Privacy Policy</a></li>
                        <li><a href="#">Terms of Service</a></li>
                        <li><a href="#">Cookies</a></li>
                    </ul>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
```

---

## `src/components/Hero/Hero.jsx`

```jsx
import "./Hero.css"
import hero_image from "../../assets/images/hero/hero.jpg"
import truck from "../../assets/icons/truck.svg"

function Hero() {
    return (
        <header className="hero">
            <div className="section-padding">
                <div className="container">
                    <div className="hero-content">
                        <div className="hero-eyebrow">New season - Up to 30% off</div>
                        <h1 className="hero-heading">Upgrade the way you live, shop & play.</h1>
                        <p>Discover thoughtfully designed electronics, fashion and home essentials. Premium quality, fair prices and free delivery on orders over $75.</p>
                        <div className="button-group">
                            <div className="button-container">
                                <a href="#" className="button-primary">Explore Collection</a>
                            </div>
                            <div className="button-container">
                                <a href="#" className="button-secondary">Learn More</a>
                            </div>

                            <div className="hero-stats_wrapper">
                                <div className="hero-stats_item">
                                    <div className="hero-stats_number">50k+</div>
                                    <div className="hero-stats_text">Happy Customer</div>
                                </div>
                                <div className="hero-stats_item">
                                    <div className="hero-stats_number">5.9/5</div>
                                    <div className="hero-stats_text">Average rating</div>
                                </div>
                                <div className="hero-stats_item">
                                    <div className="hero-stats_number">30 days</div>
                                    <div className="hero-stats_text">Free returns</div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="hero_image_wrapper">
                        <img src={hero_image} alt="" />
                        <div className="free-shipping-badge">
                            <img src={truck} alt="" />
                            <div className="free-shipping-badge_texts">
                                <div>Free shipping</div>
                                <div>On orders over $75</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Hero;
```

---

## `src/components/LocaleStorageInit/LocaleStorageInit.jsx`

```jsx
import "./LocaleStorageInit.css";
import reloadIcon from "../../assets/icons/reload.svg";
import adminIcon from "../../assets/icons/shield.svg";
import { Link } from "react-router";
import { products } from "../../data/products.js";
import { categories } from "../../data/categories.js";
import { useEffect, useState } from "react";

function LocaleStorageInit() {
    const [productsData, setProductsData] = useState([]);
    const [categoriesData, setCategoriesData] = useState([]);

    useEffect(() => {
        if (productsData.length && categoriesData.length) {
            console.log(productsData, categoriesData);
        }
    }, [productsData, categoriesData]);
 

    function refreshLocalData() {
        const storedProducts = JSON.parse(localStorage.getItem("nova-products"));
        const storedCategories = JSON.parse(localStorage.getItem("nova-categories"));

        if (storedProducts === null || storedProducts.length === 0) {
            localStorage.setItem("nova-products", JSON.stringify(products));
            setProductsData(products);
        }

        if (storedCategories === null || storedCategories.length === 0) {
            localStorage.setItem("nova-categories", JSON.stringify(categories));
            setCategoriesData(categories);
        }
    }

    return (
        <>
            <Link to="/admin" className="ls-admin" aria-label="Admin panel" title="Admin panel">
                <img src={adminIcon} alt="" />
            </Link>

            <div className="ls-init" onClick={refreshLocalData}>
                <img src={reloadIcon} alt="" />
            </div>
        </>
    );
}

export default LocaleStorageInit;
```

---

## `src/components/Navbar/Navbar.jsx`

```jsx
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
```

---

## `src/components/Products/ProductCard.jsx`

```jsx
import { Link } from "react-router";
import { useCart } from "../../context/CartContext";

export function Star({ fill = 0 }) {
    return (
        <div className="star">
            {/* Empty star */}
            <svg
                viewBox="0 0 24 24"
                className="star-empty"
                fill="#D9D9D9"
            >
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
            </svg>

            {/* Filled star */}
            <div
                className="star-filled"
                style={{ width: `${fill}%` }}
            >
                <svg viewBox="0 0 24 24" fill="#F5A623">
                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                </svg>
            </div>
        </div>
    );
}

export function Rating({ rating }) {
    return (
        <div className="rating">
            {[...Array(5)].map((_, index) => {
                const fill = Math.min(Math.max(rating - index, 0), 1) * 100;

                return <Star key={index} fill={fill} />;
            })}
        </div>
    );
}


function ProductCard({ product }) {
    const { addToCart } = useCart();
    const { name, category, price, originalPrice, rating, reviews, inStock, image } = product;

    const isOnSale = originalPrice !== null;

    const discountPercent = isOnSale
        ? Math.round(((originalPrice - price) / originalPrice) * 100)
        : 0;
    return (
        <Link to={`/products/${product.slug}`} className="product-card">
            <div className="product-card_image">
                <img src={image} alt="" />
                {
                    discountPercent > 0 &&
                    <span className="discount-text">-{discountPercent}%</span>
                }
            </div>

            <div className="product-card_details">
                <span className="product-category">{category}</span>
                <h3 className="product-title">{name}</h3>
                <div className="rating-and-reviews">
                    <div className="rating-star-wrapper">
                        <div className="rating-stars">
                            <Rating rating={rating} />
                        </div>
                        <div className="rating-star-count">{rating}</div>
                    </div>
                    <div className="review-count">({reviews})</div>
                </div>

                <div className="price-wrapper">
                    <div className="current-price">${price}</div>
                    {originalPrice && <div className="regular-price">${originalPrice}</div>}
                </div>

                <div className="in-stock">

                    <div className={inStock ? "in-stock-dot" : "out-of-stock-dot"}></div>
                    <span>{inStock ? "In stock" : "Out of stock"}</span>
                </div>

                <div className="button-container">
                    <button href="#"
                        className={inStock ? "button-primary" : "button-mute"}
                        onClick={(event) => {
                            event.preventDefault();
                            if (inStock) addToCart(product);
                        }}

                        disabled={!inStock}
                    >{inStock ? "Add To Cart" : "Notify Me"}</button>
                </div>
            </div>
        </Link>
    );
}

export default ProductCard;
```

---

## `src/components/Products/Products.jsx`

```jsx
import { useState } from "react";
import SectionHeader from "../SectionHeader/SectionHeader";
import ProductCard from "./ProductCard";
import "./Product.css";

function Products() {
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [isStockOnly, setIsStockOnly] = useState(false);
    const products = JSON.parse(localStorage.getItem("nova-products") || "[]")
    const categories = JSON.parse(localStorage.getItem("nova-categories") || "[]")

    let visibleProducts = products;

    if (selectedCategory !== "All") {
        visibleProducts = visibleProducts.filter(
            (product) => product.category === selectedCategory
        );
    }

    if (isStockOnly) {
        visibleProducts = visibleProducts.filter(
            (product) => product.inStock
        );
    }

    return (
        <section id="products" className="section-products">
            <div className="section-padding">
                <div className="container">
                    <SectionHeader
                        eyebrow={"FEATURED"}
                        headingText={"Trending right now"}
                        headingTag={"h2"}
                        buttonText={"Shop all products"}
                        buttonAnchor={"#"}
                    />
                    <div className="product-control">
                        <div className="product-tab-wrapper">
                            <button
                                className={selectedCategory === "All" ? "product-tab-item is-active" : "product-tab-item"}
                                onClick={() => setSelectedCategory("All")}
                            >All</button>
                            {
                                categories.map((category) => {
                                    return (
                                        <button
                                            key={category.name}
                                            className={
                                                category.name === selectedCategory
                                                    ? "product-tab-item is-active"
                                                    : "product-tab-item"
                                            }
                                            onClick={() => setSelectedCategory(category.name)}
                                        >
                                            {category.name}
                                        </button>
                                    )
                                })
                            }
                        </div>

                        <div className="product-control_right">
                            <div className="product_result_count">Showing {8} products</div>
                            <button
                                className="is-stock-only"
                                type="button"
                                role="switch"
                                aria-checked={isStockOnly}

                                onClick={() => setIsStockOnly(!isStockOnly)}
                            >
                                <span className="is-stock-only_track">
                                    <span className="is-stock-only_knob"></span>
                                </span>
                                In stock only
                            </button>
                        </div>
                    </div>
                    <div className="product-component">
                        {
                            visibleProducts.map((product) => {
                                return (
                                    <ProductCard
                                        key={product.id}
                                        product={product}
                                    />
                                )
                            })
                        }
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Products;
```

---

## `src/components/Products/Rating.jsx`

```jsx

```

---

## `src/components/Products/Star.jsx`

```jsx

```

---

## `src/components/SectionHeader/SectionHeader.jsx`

```jsx
import "./SectionHeader.css";

function SectionHeader({eyebrow, headingText, headingTag : Heading = "h2", buttonText, buttonAnchor}) {
    return (
        <div className="section-header">
            <div className="section-heading_wrapper">
                <div className="section-eyebrow">{eyebrow}</div>
                <Heading className="section-heading">{headingText}</Heading>
            </div>

            <div className="button-container">
                <a href={buttonAnchor}>{buttonText}</a>
            </div>
        </div>
    )
}

export default SectionHeader;
```

---

## `src/components/StatusBadge/StatusBadge.jsx`

```jsx
import "./StatusBadge.css";

function StatusBadge({ status = "Pending" }) {
    const modifier = status.toLowerCase();

    return (
        <span className={`status_badge status_badge--${modifier}`}>
            {status}
        </span>
    );
}

export default StatusBadge;
```

---

## `src/context/AuthContext.jsx`

```jsx
import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        return JSON.parse(localStorage.getItem("nova-user") || "null");
    });

    function register(name, email, phone, password) {
        const users = JSON.parse(localStorage.getItem("nova-users") || "[]");

        const newUser = { id: Date.now(), name, email, phone, password, createdAt: new Date().toISOString() };

        localStorage.setItem("nova-users", JSON.stringify([...users, newUser]));

        const loggedInUser = { id: newUser.id, name, email, phone };

        localStorage.setItem("nova-user", JSON.stringify(loggedInUser));
        setUser(loggedInUser);
    }

    function login(email, password) {
        const users = JSON.parse(localStorage.getItem("nova-users") || "[]");

        const foundUser = users.find(
            user => user.email === email && user.password === password
        );

        if (!foundUser) {
            return false;
        }

        const loggedInUser = {
            id: foundUser.id,
            name: foundUser.name,
            email: foundUser.email,
            phone: foundUser.phone,
        };

        localStorage.setItem("nova-user", JSON.stringify(loggedInUser));
        setUser(loggedInUser);

        return true;
    }

    function logout() {
        localStorage.removeItem("nova-user");
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, register, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
```

---

## `src/context/CartContext.jsx`

```jsx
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
```

---

## `src/data/categories.js`

```js
import electronics from '../assets/images/categories/electronics.jpg'
import fashion from '../assets/images/categories/fashion.jpg'
import homeLiving from '../assets/images/categories/home-living.jpg'
import accessories from '../assets/images/categories/accessories.jpg'
import gaming from '../assets/images/categories/gaming.jpg'
import lifestyle from '../assets/images/categories/lifestyle.jpg'

export const categories = [
    { id: 1, name: 'Electronics', image: electronics },
    { id: 2, name: 'Fashion', image: fashion },
    { id: 3, name: 'Home & Living', image: homeLiving },
    { id: 4, name: 'Accessories', image: accessories },
    { id: 5, name: 'Gaming', image: gaming },
    { id: 6, name: 'Lifestyle', image: lifestyle },
]
```

---

## `src/data/mockAdmin.js`

```js
// Static mock data for UI demonstration only. Replace with localStorage data.
export const orderStatuses = ["Pending", "Processing", "Shipped", "Completed", "Cancelled"];

export const mockOrders = [
    { id: 1731400001, customer: "Amelia Carter", createdAt: "2026-12-10T09:24:00Z", total: 378.0, status: "Pending" },
    { id: 1731400002, customer: "Daniel Okafor", createdAt: "2026-12-09T15:02:00Z", total: 129.0, status: "Processing" },
    { id: 1731400003, customer: "Sofia Martinez", createdAt: "2026-12-07T11:40:00Z", total: 212.5, status: "Shipped" },
    { id: 1731400004, customer: "Liam Nguyen", createdAt: "2026-12-03T18:15:00Z", total: 89.0, status: "Completed" },
    { id: 1731400005, customer: "Hannah Weber", createdAt: "2026-11-29T08:51:00Z", total: 64.0, status: "Cancelled" },
];

export const mockUsers = [
    { id: 1, name: "Amelia Carter", email: "amelia.carter@example.com", createdAt: "2026-11-02T10:12:00Z" },
    { id: 2, name: "Daniel Okafor", email: "daniel.okafor@example.com", createdAt: "2026-11-08T14:33:00Z" },
    { id: 3, name: "Sofia Martinez", email: "sofia.martinez@example.com", createdAt: "2026-11-15T09:05:00Z" },
    { id: 4, name: "Liam Nguyen", email: "liam.nguyen@example.com", createdAt: "2026-11-21T17:48:00Z" },
    { id: 5, name: "Hannah Weber", email: "hannah.weber@example.com", createdAt: "2026-12-01T12:20:00Z" },
];

export const mockCustomerOrders = [
    {
        id: 1731400001,
        createdAt: "2026-12-10T09:24:00Z",
        total: 378.0,
        status: "Processing",
        items: [
            { name: "Aero Wireless Headphones", quantity: 1, price: 129 },
            { name: "Pulse Smartwatch S5", quantity: 1, price: 249 },
        ],
    },
    {
        id: 1731400004,
        createdAt: "2026-12-03T18:15:00Z",
        total: 89.0,
        status: "Completed",
        items: [{ name: "Stride Runner Sneakers", quantity: 1, price: 89 }],
    },
];
```

---

## `src/data/products.js`

```js
import headphones from '../assets/images/products/headphones.jpg'
import smartwatch from '../assets/images/products/smartwatch.jpg'
import sneakers from '../assets/images/products/sneakers.jpg'
import jacket from '../assets/images/products/jacket.jpg'
import speaker from '../assets/images/products/speaker.jpg'
import wallet from '../assets/images/products/wallet.jpg'
import lamp from '../assets/images/products/lamp.jpg'
import backpack from '../assets/images/products/backpack.jpg'

export const products = [
    {
        id: 1,
        name: 'Aero Wireless Headphones',
        slug: 'aero-wireless-headphones',
        category: 'Electronics',
        price: 129,
        originalPrice: 179,
        rating: 4.8,
        reviews: 214,
        inStock: false,
        image: headphones,
        description: 'Experience immersive sound with premium wireless headphones, comfortable ear cushions, and long-lasting battery life.',
        about: 'The Aero Wireless Headphones are designed for everyday listening. Enjoy rich, balanced audio whether you are working, travelling, or relaxing. Their soft over-ear cushions provide lasting comfort, while wireless connectivity keeps your setup clean and convenient.',
        specifications: {
            material: 'Premium ABS plastic and protein leather',
            dimensions: '19 × 17 × 8 cm',
            weight: '250g',
            warranty: '1 year'
        }
    },
    {
        id: 2,
        name: 'Pulse Smartwatch S5',
        slug: 'pulse-smartwatch-s5',
        category: 'Electronics',
        price: 249,
        originalPrice: null,
        rating: 4.6,
        reviews: 158,
        inStock: false,
        image: smartwatch,
        description: 'Stay connected and keep track of your daily activity with a sleek smartwatch built for modern life.',
        about: 'The Pulse Smartwatch S5 combines everyday convenience with a clean, modern design. Monitor your activity, receive notifications, and access useful features directly from your wrist. Its lightweight build makes it comfortable enough for all-day wear.',
        specifications: {
            material: 'Aluminium alloy and silicone',
            dimensions: '45 × 38 × 11 mm',
            weight: '42g',
            warranty: '1 year'
        }
    },
    {
        id: 3,
        name: 'Stride Runner Sneakers',
        slug: 'stride-runner-sneakers',
        category: 'Fashion',
        price: 89,
        originalPrice: 120,
        rating: 4.9,
        reviews: 342,
        inStock: true,
        image: sneakers,
        description: 'Move comfortably throughout the day with lightweight sneakers designed for everyday versatility.',
        about: 'Stride Runner Sneakers offer a balance of comfort, support, and contemporary style. Their breathable upper helps keep your feet comfortable, while the cushioned sole provides support for daily walks and casual activities.',
        specifications: {
            material: 'Breathable mesh and rubber',
            dimensions: 'Available in multiple sizes',
            weight: '620g per pair',
            warranty: '6 months'
        }
    },
    {
        id: 4,
        name: 'Arc Leather Jacket',
        slug: 'arc-leather-jacket',
        category: 'Fashion',
        price: 219,
        originalPrice: null,
        rating: 4.5,
        reviews: 87,
        inStock: true,
        image: jacket,
        description: 'A timeless leather jacket with a refined silhouette and versatile styling for everyday wear.',
        about: 'The Arc Leather Jacket brings classic design into a modern wardrobe. Its structured silhouette and carefully finished details create a versatile outer layer that works across casual and smart-casual outfits.',
        specifications: {
            material: 'Premium faux leather and polyester lining',
            dimensions: 'Available in multiple sizes',
            weight: '850g',
            warranty: '6 months'
        }
    },
    {
        id: 5,
        name: 'Orbit Bluetooth Speaker',
        slug: 'orbit-bluetooth-speaker',
        category: 'Electronics',
        price: 79,
        originalPrice: 99,
        rating: 4.7,
        reviews: 203,
        inStock: false,
        image: speaker,
        description: 'Enjoy clear, room-filling audio with a compact Bluetooth speaker made for music on the go.',
        about: 'The Orbit Bluetooth Speaker delivers convenient wireless listening in a compact design. Connect your devices with Bluetooth and enjoy your favourite music at home, outdoors, or wherever the day takes you.',
        specifications: {
            material: 'ABS plastic and fabric mesh',
            dimensions: '18 × 8 × 8 cm',
            weight: '480g',
            warranty: '1 year'
        }
    },
    {
        id: 6,
        name: 'Heritage Leather Wallet',
        slug: 'heritage-leather-wallet',
        category: 'Accessories',
        price: 45,
        originalPrice: null,
        rating: 4.8,
        reviews: 129,
        inStock: true,
        image: wallet,
        description: 'Keep your everyday essentials organized with a compact wallet featuring a timeless design.',
        about: 'The Heritage Leather Wallet combines practical storage with understated style. Its compact design offers dedicated space for cards and cash without adding unnecessary bulk to your everyday carry.',
        specifications: {
            material: 'Genuine leather',
            dimensions: '11 × 9 × 2 cm',
            weight: '90g',
            warranty: '6 months'
        }
    },
    {
        id: 7,
        name: 'Lumen Desk Lamp',
        slug: 'lumen-desk-lamp',
        category: 'Home & Living',
        price: 59,
        originalPrice: 75,
        rating: 4.4,
        reviews: 64,
        inStock: true,
        image: lamp,
        description: 'Bring focused lighting to your workspace with a minimal desk lamp designed for everyday use.',
        about: 'The Lumen Desk Lamp adds practical lighting to your desk or bedside table. Its clean silhouette fits naturally into modern interiors, while its adjustable design helps direct light where you need it most.',
        specifications: {
            material: 'Aluminium alloy and ABS plastic',
            dimensions: '35 × 15 × 15 cm',
            weight: '700g',
            warranty: '1 year'
        }
    },
    {
        id: 8,
        name: 'Voyager Daypack',
        slug: 'voyager-daypack',
        category: 'Accessories',
        price: 99,
        originalPrice: null,
        rating: 4.7,
        reviews: 176,
        inStock: true,
        image: backpack,
        description: 'Carry your daily essentials with a versatile backpack designed for comfort and organization.',
        about: 'The Voyager Daypack is built for daily commutes, short trips, and everyday adventures. Its spacious main compartment and practical storage options help keep your belongings organized, while adjustable shoulder straps provide a comfortable fit.',
        specifications: {
            material: 'Water-resistant polyester',
            dimensions: '45 × 30 × 15 cm',
            weight: '650g',
            warranty: '1 year'
        }
    },
]
```

---

## `src/main.jsx`

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter } from "react-router";
import App from './App.jsx'
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
```

---

## `src/pages/Admin/Admin.jsx`

```jsx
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
```

---

## `src/pages/Checkout/Checkout.jsx`

```jsx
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
```

---

## `src/pages/Home/Home.jsx`

```jsx
import { useEffect } from "react";
import { useLocation } from "react-router";
import Hero from "../../components/Hero/Hero";
import Categories from "../../components/Categories/Categories";
import Products from "../../components/Products/Products";

function Home() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const section = document.querySelector(location.hash);
      if (section) {
        section.scrollIntoView();
      }
    }
  }, [location]);

  return (
    <>
      <Hero />
      <Categories />
      <Products />
    </>
  );
}

export default Home;
```

---

## `src/pages/OrderConfirmation/OrderConfirmation.jsx`

```jsx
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
```

---

## `src/pages/ProductDetails/ProductDetails.jsx`

```jsx
import { Rating } from "../../components/Products/ProductCard";
import "./ProductDetails.css"
import { useParams, Navigate } from "react-router";
import { useState } from "react";
import { useCart } from "../../context/CartContext";



function ProductDetails() {
    const products = JSON.parse(localStorage.getItem("nova-products") || "[]")

    const { addToCart, cart } = useCart();
    const [quantity, setQuantity] = useState(1);

    function incrementQuantity() {
        setQuantity((prev) => prev + 1);
    }

    function decrementQuantity() {
        setQuantity((prev) => Math.max(1, prev - 1));
    }

    function handleAddToCart() {
        addToCart(product, quantity);
    }

    const { slug } = useParams();

    const product = /^\d+$/.test(slug)
        ? products.find((item) => item.id === Number(slug))
        : products.find((item) => item.slug === slug);

    if (!product) {
        return <div>Product not found.</div>;
    }

    if (/^\d+$/.test(slug)) {
        return <Navigate to={`/products/${product.slug}`} replace />;
    }

    const cartItem = cart.find(
        (item) => item.id === product.id
    );

    const cartQuantity = cartItem ? cartItem.quantity : 0;

    const inStock = product.inStock;
    const discount = product.originalPrice
        ? Math.round(
            ((product.originalPrice - product.price) / product.originalPrice) * 100
        )
        : 0;

    return (
        <div className="page-wrapper">
            <header className="product_hero">
                <div className="product_hero_image">
                    <img src={product.image} alt="" />
                </div>
                <div className="product_hero_details">
                    {discount > 0 && (
                        <div className="discount-amount">
                            -{discount}%
                        </div>
                    )}
                    <h1 className="product-title">{product.name}</h1>
                    <div className="rating-and-reviews">
                        <div className="rating-star-wrapper">
                            <div className="rating-stars">
                                <Rating rating={product.rating} />
                            </div>
                            <div className="rating-star-count">{product.rating}</div>
                        </div>
                        <div className="review-count">({product.reviews})</div>
                    </div>
                    <div className="product_details">
                        {product.description}
                    </div>
                    <div className="in-stock">

                        <div className={inStock ? "in-stock-dot" : "out-of-stock-dot"}></div>
                        <span>{inStock ? "In stock" : "Out of stock"}</span>
                    </div>
                    <div className="quantity-wrapper">
                        <div className="cart-item_counter">
                            <button
                                className="cart-item_decrement"
                                onClick={decrementQuantity}
                                disabled={quantity === 1}
                            >
                                -
                            </button>

                            <span>{quantity}</span>

                            <button
                                className="cart-item_increment"
                                onClick={incrementQuantity}
                            >
                                +
                            </button>
                        </div>
                        {cartQuantity > 0 && (
                            <p className="already-in-cart">
                                {cartQuantity} already in your cart
                            </p>
                        )}
                        <button
                            className="add-to-cart"
                            onClick={handleAddToCart}
                            disabled={!product.inStock}
                        >
                            {product.inStock ? "Add to Cart" : "Out of Stock"}
                        </button>
                    </div>
                    <div className="extra-details">
                        <div className="extra-details_icon_wrapper">
                        </div>
                        <div className="extra-details-item">
                            <div className="extra-details-title">Free shipping</div>
                            <div className="extra-details-subtext">On orders over $75</div>
                        </div>
                        <div className="extra-details-item">
                            <div className="extra-details-title">Easy returns</div>
                            <div className="extra-details-subtext">Return any item within 30 days</div>
                        </div>
                        <div className="extra-details-item">
                            <div className="extra-details-title">Secure payments</div>
                            <div className="extra-details-subtext">Your card details are encrypted</div>
                        </div>
                    </div>
                </div>
            </header>

            <section className="product-info">
                <div className="about-product">
                    <h2>About Product</h2>
                    <p>{product.about}</p>
                </div>

                <div className="specifications">
                    <ul className="specification-list">
                        <li>
                            <span>Material</span>
                            <span>{product.specifications.material}</span>
                        </li>

                        <li>
                            <span>Dimensions</span>
                            <span>{product.specifications.dimensions}</span>
                        </li>

                        <li>
                            <span>Weight</span>
                            <span>{product.specifications.weight}</span>
                        </li>

                        <li>
                            <span>Warranty</span>
                            <span>{product.specifications.warranty}</span>
                        </li>
                    </ul>
                </div>
            </section>
        </div>
    );
}

export default ProductDetails;
```

---

## `src/pages/Profile/Profile.jsx`

```jsx
import "./Profile.css";
import { useAuth } from "../../context/AuthContext";
import { Link } from "react-router";
import { useNavigate } from "react-router";
import StatusBadge from "../../components/StatusBadge/StatusBadge";



function Profile() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const orders = JSON.parse(
        localStorage.getItem("nova-orders") || "[]"
    );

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
```

---

## `src/pages/SignIn/SignIn.jsx`

```jsx
import "./SignIn.css";
import { Link } from "react-router";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router";

function SignIn() {
    const { login } = useAuth();
    const navigate = useNavigate();

    function handleSubmit(event) {
        event.preventDefault();

        const formData = new FormData(event.target);

        const success = login(
            formData.get("email"),
            formData.get("password")
        );

        if (success) {
            navigate("/profile");
        } else {
            alert("Invalid email or password.");
        }
    }

    return (
        <main className="auth_page">
            <div className="auth_container">
                <h1>Welcome back</h1>
                <p>Sign in to your Nova account.</p>

                <form onSubmit={handleSubmit}>
                    <div className="auth_field">
                        <label htmlFor="email">Email address</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="you@example.com"
                        />
                    </div>

                    <div className="auth_field">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            placeholder="Enter your password"
                        />
                    </div>

                    <button type="submit">Sign In</button>
                </form>

                <p>
                    Don't have an account? <Link to="/register">Sign up</Link>
                </p>
            </div>
        </main>
    );
}

export default SignIn;
```

---

## `src/pages/SignUp/SignUp.jsx`

```jsx
import "./SignUp.css";
import { Link } from "react-router";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router";

function SignUp() {
    const { register } = useAuth();
    const navigate = useNavigate();

    function handleSubmit(event) {
        event.preventDefault();

        const formData = new FormData(event.target);

        const name = formData.get("name");
        const email = formData.get("email");
        const phone = formData.get("phone");
        const password = formData.get("password");
        const confirmPassword = formData.get("confirmPassword");

        if (password !== confirmPassword) {
            alert("Passwords do not match.");
            return;
        }

        register(name, email, phone, password);
        navigate("/profile");
    }

    return (
        <main className="auth_page">
            <div className="auth_container">
                <h1>Create an account</h1>
                <p>Join Nova and start shopping.</p>

                <form onSubmit={handleSubmit}>
                    <div className="auth_field">
                        <label htmlFor="name">Full name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            placeholder="Your full name"
                        />
                    </div>

                    <div className="auth_field">
                        <label htmlFor="email">Email address</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="you@example.com"
                        />
                    </div>

                    <div className="auth_field">
                        <label htmlFor="phone">Phone Number</label>
                        <input
                            type="tel"
                            id="phone"
                            name="phone"
                            placeholder="Enter your phone number"
                        />
                    </div>

                    <div className="auth_field">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            placeholder="Create a password"
                        />
                    </div>

                    <div className="auth_field">
                        <label htmlFor="confirmPassword">Confirm password</label>
                        <input
                            type="password"
                            id="confirmPassword"
                            name="confirmPassword"
                            placeholder="Confirm your password"
                        />
                    </div>

                    <button type="submit">Create Account</button>
                </form>

                <p>
                    Already have an account? <Link to="/login">Sign in</Link>
                </p>
            </div>
        </main>
    );
}

export default SignUp;
```
