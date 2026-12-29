import { useState } from "react";
import orderService from "../services/orderService";

function useOrders() {
    const [orders, setOrders] = useState(() => {
        return orderService.getOrders();
    });

    function addOrder(order) {
        const newOrder = orderService.addOrder(order);

        setOrders((currentOrders) => [
            ...currentOrders,
            newOrder,
        ]);

        return newOrder;
    }

    function updateOrderStatus(orderId, status) {
        const updatedOrder = orderService.updateOrderStatus(orderId, status);

        setOrders((currentOrders) => {
            return currentOrders.map((order) => {
                if (order.id === orderId) {
                    return updatedOrder;
                }

                return order;
            });
        });
    }

    return {
        orders,
        addOrder,
        updateOrderStatus,
    };
}

export default useOrders;
