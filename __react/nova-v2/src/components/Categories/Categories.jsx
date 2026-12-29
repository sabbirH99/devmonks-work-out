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