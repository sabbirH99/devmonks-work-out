import { useState } from "react";
import productService from "../services/productService";

function useProducts() {
    const [products, setProducts] = useState(() => {
        return productService.getProducts();
    });

    function addProduct(product) {
        const newProduct = productService.addProduct(product);

        setProducts((currentProducts) => [...currentProducts, newProduct]);
    }

    return {
        products,
        addProduct,
    };
}

export default useProducts;
