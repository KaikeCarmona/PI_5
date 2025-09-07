import { useRouter } from "expo-router";
import React, { createContext, useContext } from "react";

type AuthState = {
    isLogged: boolean;
    login: () => void;
    logout: () => void;
}
export const AuthContext = createContext<AuthState>({
    isLogged: false,
    login: () => { },
    logout: () => { }
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [isLogged, setIsLogged] = React.useState(false);


    const router = useRouter();

    const login = () => {
        setIsLogged(true);
        router.replace('/'); // vai para a home
    }
    const logout = () => {
        setIsLogged(false);
    }

    return (
        <AuthContext.Provider value={{ isLogged, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}