import { Rating } from "../../components/Products/ProductCard";
import "./ProductDetails.css"
import { useParams, Navigate } from "react-router";
import { useState } from "react";
import { useCart } from "../../context/CartContext";
import { useProductContext } from "../../context/ProductContext";



function ProductDetails() {
    const { products } = useProductContext();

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
