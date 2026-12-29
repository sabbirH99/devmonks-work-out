import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        return JSON.parse(localStorage.getItem("nova-user") || "null");
    });

    function register(name, email, phone, password) {
        const users = JSON.parse(localStorage.getItem("nova-users") || "[]");

        const newUser = { id: Date.now(), name, email, phone, password, createdAt: new Date().toISOString() };

        localStorage.setItem("nova-users", JSON.stringify([...users, newUser]));

        const loggedInUser = { id: newUser.id, name, email, phone };

        localStorage.setItem("nova-user", JSON.stringify(loggedInUser));
        setUser(loggedInUser);
    }

    function login(email, password) {
        const users = JSON.parse(localStorage.getItem("nova-users") || "[]");

        const foundUser = users.find(
            user => user.email === email && user.password === password
        );

        if (!foundUser) {
            return false;
        }

        const loggedInUser = {
            id: foundUser.id,
            name: foundUser.name,
            email: foundUser.email,
            phone: foundUser.phone,
        };

        localStorage.setItem("nova-user", JSON.stringify(loggedInUser));
        setUser(loggedInUser);

        return true;
    }

    function logout() {
        localStorage.removeItem("nova-user");
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, register, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}