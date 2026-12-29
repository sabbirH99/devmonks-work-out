import { useState } from "react";
import categoryService from "../services/categoryService";

function useCategories() {
    const [categories, setCategories] = useState(() => {
        return categoryService.getCategories();
    });

    function addCategory(category) {
        const newCategory = categoryService.addCategory(category);

        setCategories((currentCategories) => [
            ...currentCategories,
            newCategory,
        ]);
    }

    return {
        categories,
        addCategory,
    };
}

export default useCategories;
