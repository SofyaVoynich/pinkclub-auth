import Logo from "./Logo";
import { useAuthStore } from "../store/authStore";

export default function Header() {
    const isDark = useAuthStore((state) => state.isDark);

    const toggleTheme = useAuthStore((state) => state.toggleTheme);
    return (
        <header className="header">
            <Logo />

            <button
                id="theme-button"
                className="theme-button"
                type="button"
                onClick={toggleTheme}
                aria-pressed={isDark}
                aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            >
                {isDark ? "☀" : "☾"}
            </button>
        </header>
    );
}
