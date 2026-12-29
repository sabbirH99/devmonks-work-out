import { useState } from "react";
import SectionHeader from "../SectionHeader/SectionHeader";
import ProductCard from "./ProductCard";
import "./Product.css";
import { useProductContext } from "../../context/ProductContext";
import { useCategoryContext } from "../../context/CategoryContext";

function Products() {
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [isStockOnly, setIsStockOnly] = useState(false);
    const { products } = useProductContext();
    const { categories } = useCategoryContext();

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
