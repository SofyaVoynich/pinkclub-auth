import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup, waitFor } from "@testing-library/react";

import LoginForm from "./LoginForm";
import { useAuthStore } from "../store/authStore";

beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();

    useAuthStore.setState({
        email: "",
        authorized: false,
        isDark: false
    });
});

afterEach(() => {
    cleanup();
});

describe("LoginForm", () => {
    it("Renders login form", () => {
        render(<LoginForm onSuccess={vi.fn()} />);

        expect(screen.getByText("Welcome")).toBeInTheDocument();
        expect(screen.getByLabelText("Email")).toBeInTheDocument();
        expect(screen.getByLabelText("Password")).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Sign in" })).toBeInTheDocument();
    });

    it("Shows errors for empty fields", () => {
        render(<LoginForm onSuccess={vi.fn()} />);

        fireEvent.click(screen.getByRole("button", { name: "Sign in" }));

        expect(screen.getByText("Please enter a valid email address.")).toBeInTheDocument();

        expect(
            screen.getByText("Use at least 8 characters, one uppercase letter and one number.")
        ).toBeInTheDocument();
    });

    it("Toggles password visibility", () => {
        render(<LoginForm onSuccess={vi.fn()} />);

        const password = screen.getByLabelText("Password");

        expect(password).toHaveAttribute("type", "password");

        fireEvent.click(screen.getByRole("button", { name: "Show password" }));

        expect(password).toHaveAttribute("type", "text");

        fireEvent.click(screen.getByRole("button", { name: "Hide password" }));

        expect(password).toHaveAttribute("type", "password");
    });

    it("Changes remember me checkbox", () => {
        render(<LoginForm onSuccess={vi.fn()} />);

        const checkbox = screen.getByLabelText("Remember me");

        expect(checkbox).not.toBeChecked();

        fireEvent.click(checkbox);

        expect(checkbox).toBeChecked();
    });

    it("Shows demo credentials", () => {
        render(<LoginForm onSuccess={vi.fn()} />);

        fireEvent.click(screen.getByRole("button", { name: "Forgot password?" }));

        expect(screen.getByText("Demo account: demo@example.com / Demo1234")).toBeInTheDocument();
    });

    it("Shows Google demo message", () => {
        render(<LoginForm onSuccess={vi.fn()} />);

        fireEvent.click(screen.getByRole("button", { name: "Google" }));

        expect(
            screen.getByText("Google sign-in is a demo. No external account is connected.")
        ).toBeInTheDocument();
    });

    it("Shows GitHub demo message", () => {
        render(<LoginForm onSuccess={vi.fn()} />);

        fireEvent.click(screen.getByRole("button", { name: "GitHub" }));

        expect(
            screen.getByText("GitHub sign-in is a demo. No external account is connected.")
        ).toBeInTheDocument();
    });

    it("Signs in with correct credentials", async () => {
        const onSuccess = vi.fn();

        render(<LoginForm onSuccess={onSuccess} />);

        fireEvent.change(screen.getByLabelText("Email"), {
            target: { value: "demo@example.com" }
        });

        fireEvent.change(screen.getByLabelText("Password"), {
            target: { value: "Demo1234" }
        });

        fireEvent.click(screen.getByRole("button", { name: "Sign in" }));

        expect(screen.getByRole("button", { name: "Signing in..." })).toBeDisabled();

        await waitFor(
            () => {
                expect(onSuccess).toHaveBeenCalledTimes(1);
            },
            { timeout: 3000 }
        );

        expect(useAuthStore.getState().authorized).toBe(true);
        expect(useAuthStore.getState().email).toBe("demo@example.com");
    });

    it("Rejects incorrect credentials", async () => {
        const onSuccess = vi.fn();

        render(<LoginForm onSuccess={onSuccess} />);

        fireEvent.change(screen.getByLabelText("Email"), {
            target: { value: "demo@example.com" }
        });

        fireEvent.change(screen.getByLabelText("Password"), {
            target: { value: "Wrong1234" }
        });

        fireEvent.click(screen.getByRole("button", { name: "Sign in" }));

        expect(
            await screen.findByText("Incorrect email or password.", {}, { timeout: 3000 })
        ).toBeInTheDocument();

        expect(onSuccess).not.toHaveBeenCalled();
        expect(useAuthStore.getState().authorized).toBe(false);
    });
});
