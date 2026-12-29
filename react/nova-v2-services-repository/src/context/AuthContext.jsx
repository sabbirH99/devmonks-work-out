import { createContext, useContext } from "react";
import useAuthState from "../hooks/useAuth";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const authState = useAuthState();

    return (
        <AuthContext.Provider value={authState}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used inside AuthProvider");
    }

    return context;
}