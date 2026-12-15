import { describe, it, expect } from "vitest";
import { validateEmail, validatePassword, checkCredentials } from "./validation";

describe("Email validation", () => {
    it("Accepts valid email", () => {
        expect(validateEmail("demo@example.com")).toBe(true);
    });

    it("Rejects email without @", () => {
        expect(validateEmail("demoexample.com")).toBe(false);
    });

    it("Rejects email without domain", () => {
        expect(validateEmail("demo@")).toBe(false);
    });

    it("Rejects empty email", () => {
        expect(validateEmail("")).toBe(false);
    });
});

describe("Password validation", () => {
    it("Accepts valid password", () => {
        expect(validatePassword("Demo1234")).toBe(true);
    });

    it("Rejects short password", () => {
        expect(validatePassword("Ab1")).toBe(false);
    });

    it("Rejects password without uppercase letter", () => {
        expect(validatePassword("demo1234")).toBe(false);
    });

    it("Rejects password without number", () => {
        expect(validatePassword("DemoPassword")).toBe(false);
    });

    it("Rejects empty password", () => {
        expect(validatePassword("")).toBe(false);
    });
});

describe("Authorization", () => {
    it("Accepts correct credentials", () => {
        expect(checkCredentials("demo@example.com", "Demo1234")).toBe(true);
    });

    it("Rejects incorrect email", () => {
        expect(checkCredentials("wrong@example.com", "Demo1234")).toBe(false);
    });

    it("Rejects incorrect password", () => {
        expect(checkCredentials("demo@example.com", "Wrong1234")).toBe(false);
    });
});
