const PRODUCT_STORAGE_KEY = "nova-products";

export function getProducts() {
    const storedProducts = localStorage.getItem(PRODUCT_STORAGE_KEY);

    return storedProducts ? JSON.parse(storedProducts) : [];
}

export function saveProducts(products) {
    localStorage.setItem(PRODUCT_STORAGE_KEY, JSON.stringify(products));
}
