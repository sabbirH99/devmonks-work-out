import { getProducts, saveProducts } from "../repositories/productRepository";

function addProduct(product) {
    const products = getProducts();

    const newProduct = {
        ...product,
        id: Date.now(),
    };

    saveProducts([...products, newProduct]);

    return newProduct;
}

export default {
    getProducts,
    addProduct,
};
