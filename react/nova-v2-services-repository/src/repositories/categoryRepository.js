const CATEGORY_STORAGE_KEY = "nova-categories";

export function getCategories() {
    const storedCategories = localStorage.getItem(CATEGORY_STORAGE_KEY);

    return storedCategories ? JSON.parse(storedCategories) : [];
}

export function saveCategories(categories) {
    localStorage.setItem(CATEGORY_STORAGE_KEY, JSON.stringify(categories));
}
