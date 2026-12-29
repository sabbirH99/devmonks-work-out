import { createContext, useContext } from "react";
import useCategories from "../hooks/useCategories";

export const CategoryContext = createContext(null);

export function CategoryProvider({ children }) {
    const value = useCategories();

    return (
        <CategoryContext.Provider value={value}>
            {children}
        </CategoryContext.Provider>
    );
}

export function useCategoryContext() {
    const context = useContext(CategoryContext);

    if (!context) {
        throw new Error("useCategoryContext must be used inside CategoryProvider");
    }

    return context;
}
