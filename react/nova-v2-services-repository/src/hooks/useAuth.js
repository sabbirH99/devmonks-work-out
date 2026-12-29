import { useState } from "react";
import authService from "../services/authService";

function useAuthState() {
    const [users, setUsers] = useState(() => {
        return authService.getUsers();
    });

    const [user, setUser] = useState(() => {
        return authService.getCurrentUser();
    });

    function register(name, email, phone, password) {
        const newUser = authService.register(
            name,
            email,
            phone,
            password
        );

        setUser(newUser);
        setUsers(authService.getUsers());
    }

    function login(email, password) {
        const loggedInUser = authService.login(email, password);

        if (!loggedInUser) {
            return false;
        }

        setUser(loggedInUser);

        return true;
    }

    function logout() {
        authService.logout();
        setUser(null);
    }

    return {
        users,
        user,
        register,
        login,
        logout,
    };
}

export default useAuthState;
