import { useEffect, useState } from "react";

import Header from "./components/Header";
import Footer from "./components/Footer";
import LoginForm from "./components/LoginForm";
import Dashboard from "./components/Dashboard";
import Confetti from "./components/Confetti";

import { useAuthStore } from "./store/authStore";

import "./App.css";

export default function App() {
    const authorized = useAuthStore((state) => state.authorized);

    const isDark = useAuthStore((state) => state.isDark);

    const restoreSession = useAuthStore((state) => state.restoreSession);

    const [showConfetti, setShowConfetti] = useState(false);

    useEffect(() => {
        restoreSession();
    }, [restoreSession]);

    useEffect(() => {
        document.body.classList.toggle("dark", isDark);
    }, [isDark]);

    useEffect(() => {
        if (!showConfetti) return;

        const timer = window.setTimeout(() => {
            setShowConfetti(false);
        }, 5000);

        return () => window.clearTimeout(timer);
    }, [showConfetti]);

    return (
        <>
            <Header />

            <main className="main">
                {authorized ? <Dashboard /> : <LoginForm onSuccess={() => setShowConfetti(true)} />}
            </main>

            <Footer />

            {authorized && showConfetti && <Confetti />}
        </>
    );
}
