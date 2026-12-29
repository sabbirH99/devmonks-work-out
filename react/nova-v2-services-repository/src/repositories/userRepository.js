const USERS_STORAGE_KEY = "nova-users";
const CURRENT_USER_STORAGE_KEY = "nova-user";

export function getUsers() {
    const storedUsers = localStorage.getItem(USERS_STORAGE_KEY);

    return storedUsers ? JSON.parse(storedUsers) : [];
}

export function saveUsers(users) {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
}

export function getCurrentUser() {
    const storedUser = localStorage.getItem(CURRENT_USER_STORAGE_KEY);

    return storedUser ? JSON.parse(storedUser) : null;
}

export function saveCurrentUser(user) {
    localStorage.setItem(CURRENT_USER_STORAGE_KEY, JSON.stringify(user));
}

export function removeCurrentUser() {
    localStorage.removeItem(CURRENT_USER_STORAGE_KEY);
}
