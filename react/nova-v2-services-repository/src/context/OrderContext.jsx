import { createContext, useContext } from "react";
import useOrders from "../hooks/useOrders";

export const OrderContext = createContext(null);

export function OrderProvider({ children }) {
    const value = useOrders();

    return (
        <OrderContext.Provider value={value}>
            {children}
        </OrderContext.Provider>
    );
}

export function useOrderContext() {
    const context = useContext(OrderContext);

    if (!context) {
        throw new Error("useOrderContext must be used inside OrderProvider");
    }

    return context;
}
