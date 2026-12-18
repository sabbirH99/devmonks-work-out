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