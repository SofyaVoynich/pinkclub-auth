import { create } from "zustand";
interface AuthSession {
    email: string;
    authorized: boolean;
}
interface AuthState {
    email: string;
    authorized: boolean;
    isDark: boolean;

    login: (email: string, remember: boolean) => void;
    logout: () => void;
    restoreSession: () => void;
    toggleTheme: () => void;
}
export const useAuthStore = create<AuthState>((set) => ({
    email: "",
    authorized: false,
    isDark: localStorage.getItem("theme") === "dark",

    login: (email, remember) => {
        const session: AuthSession = {
            email,
            authorized: true
        };

        localStorage.removeItem("authSession");
        sessionStorage.removeItem("authSession");

        const storage = remember ? localStorage : sessionStorage;

        storage.setItem("authSession", JSON.stringify(session));

        set({
            email,
            authorized: true
        });
    },
    logout: () => {
        localStorage.removeItem("authSession");
        sessionStorage.removeItem("authSession");

        set({
            email: "",
            authorized: false
        });
    },
    restoreSession: () => {
        const savedSession =
            localStorage.getItem("authSession") || sessionStorage.getItem("authSession");

        if (!savedSession) return;

        try {
            const session = JSON.parse(savedSession);

            if (session && session.authorized === true && typeof session.email === "string") {
                set({
                    email: session.email,
                    authorized: true
                });
            }
        } catch {
            localStorage.removeItem("authSession");
            sessionStorage.removeItem("authSession");
        }
    },
    toggleTheme: () => {
        set((state) => {
            const isDark = !state.isDark;

            localStorage.setItem("theme", isDark ? "dark" : "light");

            return { isDark };
        });
    }
}));
