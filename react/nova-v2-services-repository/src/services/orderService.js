import { getOrders, saveOrders } from "../repositories/orderRepository";

function addOrder(order) {
    const orders = getOrders();

    const newOrder = {
        ...order,
        id: Date.now(),
        status: "Pending",
        createdAt: new Date().toISOString(),
    };

    saveOrders([...orders, newOrder]);

    return newOrder;
}

function updateOrderStatus(orderId, status) {
    const orders = getOrders();

    const updatedOrders = orders.map((order) => {
        if (order.id === orderId) {
            return { ...order, status };
        }

        return order;
    });

    saveOrders(updatedOrders);

    return updatedOrders.find((order) => order.id === orderId);
}

export default {
    getOrders,
    addOrder,
    updateOrderStatus,
};
