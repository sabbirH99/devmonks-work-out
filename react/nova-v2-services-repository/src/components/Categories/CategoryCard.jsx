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