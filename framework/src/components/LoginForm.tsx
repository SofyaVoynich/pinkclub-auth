import { useState, useRef, useEffect } from "react";
import type { FormEvent } from "react";

import { useAuthStore } from "../store/authStore";

import { validateEmail, validatePassword, checkCredentials } from "../utils/validation";

interface LoginFormProps {
    onSuccess: () => void;
}
export default function LoginForm({ onSuccess }: LoginFormProps) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [remember, setRemember] = useState(false);

    const [showPassword, setShowPassword] = useState(false);

    const [emailError, setEmailError] = useState("");
    const [passwordError, setPasswordError] = useState("");

    const [message, setMessage] = useState("");

    const [messageType, setMessageType] = useState<"error" | "success">("success");

    const [loading, setLoading] = useState(false);

    const emailRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);

    const timerRef = useRef<number | null>(null);

    const login = useAuthStore((state) => state.login);

    useEffect(() => {
        return () => {
            if (timerRef.current !== null) {
                window.clearTimeout(timerRef.current);
            }
        };
    }, []);

    function showMessage(text: string, type: "error" | "success") {
        setMessage(text);
        setMessageType(type);
    }

    function shakeInput(input: HTMLInputElement | null) {
        if (!input) return;

        input.classList.remove("shake");

        void input.offsetWidth;

        input.classList.add("shake");
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (loading) return;

        setEmailError("");
        setPasswordError("");
        setMessage("");

        const enteredEmail = email.trim().toLowerCase();

        const validEmail = validateEmail(enteredEmail);
        const validPassword = validatePassword(password);

        if (!validEmail) {
            setEmailError("Please enter a valid email address.");

            shakeInput(emailRef.current);
        }

        if (!validPassword) {
            setPasswordError(
                "Use at least 8 characters, " + "one uppercase letter and one number."
            );

            shakeInput(passwordRef.current);
        }

        if (!validEmail || !validPassword) {
            if (!validEmail) {
                emailRef.current?.focus();
            } else {
                passwordRef.current?.focus();
            }

            return;
        }

        setLoading(true);

        timerRef.current = window.setTimeout(() => {
            setLoading(false);

            if (checkCredentials(enteredEmail, password)) {
                login(enteredEmail, remember);
                setPassword("");
                onSuccess();
            } else {
                showMessage("Incorrect email or password.", "error");
            }
        }, 1000);
    }

    function socialLogin(provider: string) {
        showMessage(provider + " sign-in is a demo. No external account is connected.", "success");
    }

    return (
        <section className="login-card" id="login-card" aria-labelledby="login-title">
            <div className="flower" aria-hidden="true">
                ✿
            </div>

            <h1 id="login-title">Welcome</h1>

            <p className="description">Sign in to your account</p>

            <div className="social-buttons">
                <button
                    type="button"
                    className="social-button"
                    onClick={() => socialLogin("Google")}
                >
                    Google
                </button>

                <button
                    type="button"
                    className="social-button"
                    onClick={() => socialLogin("GitHub")}
                >
                    GitHub
                </button>
            </div>

            <div className="separator">
                <span>or continue with email</span>
            </div>

            <form id="login-form" noValidate onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="email">Email</label>

                    <input
                        ref={emailRef}
                        type="email"
                        id="email"
                        name="email"
                        placeholder="name@example.com"
                        autoComplete="email"
                        aria-describedby="email-error"
                        aria-invalid={Boolean(emailError)}
                        value={email}
                        required
                        onChange={(event) => {
                            setEmail(event.target.value);
                            setEmailError("");
                            setMessage("");
                        }}
                    />

                    <small id="email-error" className="error" aria-live="polite">
                        {emailError}
                    </small>
                </div>

                <div className="form-group">
                    <label htmlFor="password">Password</label>

                    <div className="password-wrapper">
                        <input
                            ref={passwordRef}
                            type={showPassword ? "text" : "password"}
                            id="password"
                            name="password"
                            placeholder="Enter your password"
                            autoComplete="current-password"
                            minLength={8}
                            aria-describedby="password-error"
                            aria-invalid={Boolean(passwordError)}
                            value={password}
                            required
                            onChange={(event) => {
                                setPassword(event.target.value);
                                setPasswordError("");
                                setMessage("");
                            }}
                        />

                        <button
                            type="button"
                            id="toggle-password"
                            className="toggle-password"
                            aria-label={showPassword ? "Hide password" : "Show password"}
                            aria-pressed={showPassword}
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            <svg
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                aria-hidden="true"
                            >
                                <path
                                    d="M2 12s3.5-7 10-7
                                    10 7 10 7-3.5 7-10 7
                                    S2 12 2 12Z"
                                />

                                <circle cx="12" cy="12" r="3" />
                            </svg>
                        </button>
                    </div>

                    <small id="password-error" className="error" aria-live="polite">
                        {passwordError}
                    </small>
                </div>

                <div className="form-options">
                    <label className="remember">
                        <input
                            type="checkbox"
                            id="remember"
                            name="remember"
                            checked={remember}
                            onChange={(event) => setRemember(event.target.checked)}
                        />
                        Remember me
                    </label>

                    <button
                        type="button"
                        id="forgot-password"
                        className="text-button"
                        onClick={() =>
                            showMessage("Demo account: demo@example.com / Demo1234", "success")
                        }
                    >
                        Forgot password?
                    </button>
                </div>

                <button
                    type="submit"
                    id="login-button"
                    className={loading ? "login-button loading" : "login-button"}
                    disabled={loading}
                >
                    {loading ? "Signing in..." : "Sign in"}
                </button>

                <p
                    id="message"
                    className={message ? "message " + messageType + "-message" : "message"}
                    role="status"
                    aria-live="polite"
                >
                    {message}
                </p>
            </form>
        </section>
    );
}
