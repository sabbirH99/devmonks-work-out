const ORDER_STORAGE_KEY = "nova-orders";

export function getOrders() {
    const storedOrders = localStorage.getItem(ORDER_STORAGE_KEY);

    return storedOrders ? JSON.parse(storedOrders) : [];
}

export function saveOrders(orders) {
    localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(orders));
}
