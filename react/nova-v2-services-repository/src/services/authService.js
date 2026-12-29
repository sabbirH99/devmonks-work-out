import {
    getUsers,
    saveUsers,
    getCurrentUser,
    saveCurrentUser,
    removeCurrentUser,
} from "../repositories/userRepository";

function register(name, email, phone, password) {
    const users = getUsers();

    const newUser = {
        id: Date.now(),
        name,
        email,
        phone,
        password,
        createdAt: new Date().toISOString(),
    };

    saveUsers([...users, newUser]);

    const loggedInUser = {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone,
    };
    saveCurrentUser(loggedInUser);

    return loggedInUser;
}

function login(email, password) {
    const users = getUsers();

    const foundUser = users.find(
        (user) => user.email === email && user.password === password
    );

    if (!foundUser) {
        return null;
    }

    const loggedInUser = {
        id: foundUser.id,
        name: foundUser.name,
        email: foundUser.email,
        phone: foundUser.phone,
    };
    saveCurrentUser(loggedInUser);

    return loggedInUser;
}

function logout() {
    removeCurrentUser();
}

export default {
    getUsers,
    getCurrentUser,
    register,
    login,
    logout,
};
