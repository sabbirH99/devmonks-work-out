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