export function validateEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
export function validatePassword(password: string): boolean {
    return password.length >= 8 && /[A-Z]/.test(password) && /[0-9]/.test(password);
}
export function checkCredentials(email: string, password: string): boolean {
    return email.trim().toLowerCase() === "demo@example.com" && password === "Demo1234";
}
