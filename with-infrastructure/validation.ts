const correctEmail = "demo@example.com";
const correctPassword = "Demo1234";

export function validateEmail(value: string): boolean {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(value);
}

export function validatePassword(value: string): boolean {
    return value.length >= 8 && /[A-Z]/.test(value) && /[0-9]/.test(value);
}

export function checkCredentials(email: string, password: string): boolean {
    return email === correctEmail && password === correctPassword;
}
