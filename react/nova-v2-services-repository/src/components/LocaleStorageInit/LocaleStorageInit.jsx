import "./LocaleStorageInit.css";
import reloadIcon from "../../assets/icons/reload.svg";
import adminIcon from "../../assets/icons/shield.svg";
import { Link } from "react-router";
import { products } from "../../data/products.js";
import { categories } from "../../data/categories.js";
import { useEffect, useState } from "react";
import { getProducts, saveProducts } from "../../repositories/productRepository";
import { getCategories, saveCategories } from "../../repositories/categoryRepository";

function LocaleStorageInit() {
    const [productsData, setProductsData] = useState([]);
    const [categoriesData, setCategoriesData] = useState([]);

    useEffect(() => {
        if (productsData.length && categoriesData.length) {
            console.log(productsData, categoriesData);
        }
    }, [productsData, categoriesData]);
 

    function refreshLocalData() {
        const storedProducts = getProducts();
        const storedCategories = getCategories();

        if (storedProducts.length === 0) {
            saveProducts(products);
            setProductsData(products);
        }

        if (storedCategories.length === 0) {
            saveCategories(categories);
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
