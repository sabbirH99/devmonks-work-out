import { getCategories, saveCategories } from "../repositories/categoryRepository";

function addCategory(category) {
    const categories = getCategories();

    const newCategory = {
        ...category,
        id: Date.now(),
    };

    saveCategories([...categories, newCategory]);

    return newCategory;
}

export default {
    getCategories,
    addCategory,
};
