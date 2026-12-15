import { describe, it, expect, beforeEach } from "vitest";

import { useAuthStore } from "./authStore";

beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();

    useAuthStore.setState({
        email: "",
        authorized: false,
        isDark: false
    });
});

describe("Auth store", () => {
    it("Has correct initial state", () => {
        const state = useAuthStore.getState();

        expect(state.email).toBe("");
        expect(state.authorized).toBe(false);
        expect(state.isDark).toBe(false);
    });

    it("Authorizes user", () => {
        useAuthStore.getState().login("demo@example.com", false);

        expect(useAuthStore.getState().authorized).toBe(true);
        expect(useAuthStore.getState().email).toBe("demo@example.com");
    });

    it("Saves remembered session in localStorage", () => {
        useAuthStore.getState().login("demo@example.com", true);

        expect(JSON.parse(localStorage.getItem("authSession")!)).toEqual({
            email: "demo@example.com",
            authorized: true
        });

        expect(sessionStorage.getItem("authSession")).toBeNull();
    });

    it("Saves temporary session in sessionStorage", () => {
        useAuthStore.getState().login("demo@example.com", false);

        expect(JSON.parse(sessionStorage.getItem("authSession")!)).toEqual({
            email: "demo@example.com",
            authorized: true
        });

        expect(localStorage.getItem("authSession")).toBeNull();
    });

    it("Logs out user", () => {
        useAuthStore.getState().login("demo@example.com", true);

        useAuthStore.getState().logout();

        expect(useAuthStore.getState().authorized).toBe(false);
        expect(useAuthStore.getState().email).toBe("");
        expect(localStorage.getItem("authSession")).toBeNull();
        expect(sessionStorage.getItem("authSession")).toBeNull();
    });

    it("Restores saved session", () => {
        localStorage.setItem(
            "authSession",
            JSON.stringify({
                email: "demo@example.com",
                authorized: true
            })
        );

        useAuthStore.getState().restoreSession();

        expect(useAuthStore.getState().authorized).toBe(true);
        expect(useAuthStore.getState().email).toBe("demo@example.com");
    });

    it("Restores temporary session", () => {
        sessionStorage.setItem(
            "authSession",
            JSON.stringify({
                email: "demo@example.com",
                authorized: true
            })
        );

        useAuthStore.getState().restoreSession();

        expect(useAuthStore.getState().authorized).toBe(true);
        expect(useAuthStore.getState().email).toBe("demo@example.com");
    });

    it("Handles corrupted session", () => {
        localStorage.setItem("authSession", "invalid JSON");

        useAuthStore.getState().restoreSession();

        expect(useAuthStore.getState().authorized).toBe(false);
        expect(localStorage.getItem("authSession")).toBeNull();
    });

    it("Enables dark theme", () => {
        useAuthStore.getState().toggleTheme();

        expect(useAuthStore.getState().isDark).toBe(true);
        expect(localStorage.getItem("theme")).toBe("dark");
    });

    it("Enables light theme", () => {
        useAuthStore.setState({ isDark: true });

        useAuthStore.getState().toggleTheme();

        expect(useAuthStore.getState().isDark).toBe(false);
        expect(localStorage.getItem("theme")).toBe("light");
    });
});
