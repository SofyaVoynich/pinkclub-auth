import { useAuthStore } from "../store/authStore";

export default function Dashboard() {
    const email = useAuthStore((state) => state.email);
    const logout = useAuthStore((state) => state.logout);
    return (
        <section className="login-card dashboard" id="dashboard" aria-labelledby="dashboard-title">
            <div className="flower" aria-hidden="true">
                ✿
            </div>
            <h1 id="dashboard-title">My account</h1>

            <p className="description">You have successfully signed in.</p>

            <p id="user-email">{email}</p>

            <button
                type="button"
                id="logout-button"
                className="login-button"
                onClick={logout}
                autoFocus
            >
                Sign out
            </button>
        </section>
    );
}
