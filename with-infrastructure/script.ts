import { validateEmail, validatePassword, checkCredentials } from "./validation";

interface AuthSession {
    email: string;
    authorized: boolean;
}

type MessageType = "error" | "success";

function getElement<T extends HTMLElement>(id: string): T {
    const element = document.getElementById(id);

    if (!element) {
        throw new Error("Element not found: " + id);
    }

    return element as T;
}

const form = getElement<HTMLFormElement>("login-form");
const email = getElement<HTMLInputElement>("email");
const password = getElement<HTMLInputElement>("password");
const remember = getElement<HTMLInputElement>("remember");

const emailError = getElement<HTMLElement>("email-error");
const passwordError = getElement<HTMLElement>("password-error");

const message = getElement<HTMLElement>("message");
const loginButton = getElement<HTMLButtonElement>("login-button");
const loginCard = getElement<HTMLElement>("login-card");

const dashboard = getElement<HTMLElement>("dashboard");
const userEmail = getElement<HTMLElement>("user-email");
const logoutButton = getElement<HTMLButtonElement>("logout-button");

const togglePassword = getElement<HTMLButtonElement>("toggle-password");
const themeButton = getElement<HTMLButtonElement>("theme-button");

// Вывод сообщения

function showMessage(text: string, type: MessageType): void {
    message.textContent = text;
    message.className = "message " + type + "-message";
}

// Вывод ошибки

function showError(input: HTMLInputElement, errorElement: HTMLElement, text: string): void {
    input.setAttribute("aria-invalid", "true");
    errorElement.textContent = text;

    input.classList.remove("shake");

    void input.offsetWidth;

    input.classList.add("shake");
}

// Очистка ошибок

function clearErrors(): void {
    emailError.textContent = "";
    passwordError.textContent = "";

    email.removeAttribute("aria-invalid");
    password.removeAttribute("aria-invalid");

    message.textContent = "";
    message.className = "message";
}

// Открытие личного кабинета

function openDashboard(address: string): void {
    loginCard.hidden = true;
    dashboard.hidden = false;

    userEmail.textContent = address;

    password.value = "";
    logoutButton.focus();
}

// Сохранение сессии

function saveSession(address: string): void {
    localStorage.removeItem("authSession");
    sessionStorage.removeItem("authSession");

    const session: AuthSession = {
        email: address,
        authorized: true
    };

    if (remember.checked) {
        localStorage.setItem("authSession", JSON.stringify(session));
    } else {
        sessionStorage.setItem("authSession", JSON.stringify(session));
    }
}

// Проверка типа сохранённой сессии

function isAuthSession(value: unknown): value is AuthSession {
    return (
        typeof value === "object" &&
        value !== null &&
        "authorized" in value &&
        value.authorized === true &&
        "email" in value &&
        typeof value.email === "string"
    );
}

// Восстановление сессии

function restoreSession(): void {
    const savedSession =
        localStorage.getItem("authSession") || sessionStorage.getItem("authSession");

    if (savedSession) {
        try {
            const session: unknown = JSON.parse(savedSession);

            if (isAuthSession(session)) {
                openDashboard(session.email);
            }
        } catch {
            localStorage.removeItem("authSession");
            sessionStorage.removeItem("authSession");
        }
    }
}

// Конфетти при успешном входе

function createConfetti(): void {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    const container = getElement<HTMLElement>("confetti");

    const colors: string[] = ["#edb8d0", "#bcd4ef", "#d8c4eb", "#f9dce9", "#fff2d7"];

    for (let i = 0; i < 60; i++) {
        const piece = document.createElement("div");

        piece.className = "confetti-piece";

        piece.style.left = Math.random() * 100 + "%";

        piece.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)] ?? "#edb8d0";

        piece.style.animationDelay = Math.random() * 0.8 + "s";

        piece.style.animationDuration = 2 + Math.random() * 2 + "s";

        container.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, 5000);
    }
}

// Обработка отправки формы

form.addEventListener("submit", function (event: SubmitEvent): void {
    event.preventDefault();

    clearErrors();

    const enteredEmail: string = email.value.trim().toLowerCase();
    const enteredPassword: string = password.value;

    let isValid: boolean = true;

    if (!validateEmail(enteredEmail)) {
        showError(email, emailError, "Please enter a valid email address.");

        isValid = false;
    }

    if (!validatePassword(enteredPassword)) {
        showError(
            password,
            passwordError,
            "Use at least 8 characters, one uppercase letter and one number."
        );

        isValid = false;
    }

    if (!isValid) {
        const firstInvalid = form.querySelector<HTMLElement>('[aria-invalid="true"]');

        if (firstInvalid) {
            firstInvalid.focus();
        }

        return;
    }

    loginButton.disabled = true;
    loginButton.textContent = "Signing in...";
    loginButton.classList.add("loading");

    setTimeout(() => {
        loginButton.disabled = false;
        loginButton.textContent = "Sign in";
        loginButton.classList.remove("loading");

        if (checkCredentials(enteredEmail, enteredPassword)) {
            saveSession(enteredEmail);

            openDashboard(enteredEmail);

            createConfetti();
        } else {
            showMessage("Incorrect email or password.", "error");
        }
    }, 1000);
});

// Показ и скрытие пароля

togglePassword.addEventListener("click", () => {
    const isHidden: boolean = password.type === "password";

    password.type = isHidden ? "text" : "password";

    togglePassword.setAttribute("aria-pressed", String(isHidden));

    togglePassword.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
});

// Обработка ввода электронной почты

email.addEventListener("input", () => {
    emailError.textContent = "";
    email.removeAttribute("aria-invalid");
    message.textContent = "";
});

// Обработка ввода пароля

password.addEventListener("input", () => {
    passwordError.textContent = "";
    password.removeAttribute("aria-invalid");
    message.textContent = "";
});

// Переключение цветовой темы

function applyTheme(isDark: boolean): void {
    document.body.classList.toggle("dark", isDark);

    themeButton.textContent = isDark ? "☀" : "☾";

    themeButton.setAttribute("aria-pressed", String(isDark));

    themeButton.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
}

themeButton.addEventListener("click", () => {
    const isDark: boolean = !document.body.classList.contains("dark");

    applyTheme(isDark);

    localStorage.setItem("theme", isDark ? "dark" : "light");
});

applyTheme(localStorage.getItem("theme") === "dark");

// Вход через социальные сети

const socialButtons = document.querySelectorAll<HTMLButtonElement>(".social-button");

socialButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const provider: string = button.dataset.provider ?? "Social";

        showMessage(provider + " sign-in is a demo. No external account is connected.", "success");
    });
});

// Восстановление пароля

getElement<HTMLElement>("forgot-password").addEventListener("click", () => {
    showMessage("Demo account: demo@example.com / Demo1234", "success");
});

// Выход из личного кабинета

logoutButton.addEventListener("click", () => {
    localStorage.removeItem("authSession");
    sessionStorage.removeItem("authSession");

    dashboard.hidden = true;
    loginCard.hidden = false;

    form.reset();
    clearErrors();

    password.type = "password";

    togglePassword.setAttribute("aria-pressed", "false");
    togglePassword.setAttribute("aria-label", "Show password");

    email.focus();
});

// Политика конфиденциальности

getElement<HTMLElement>("privacy-button").addEventListener("click", () => {
    alert(
        "Privacy Policy\n\n" +
            "This educational project stores only demo session " +
            "information and theme preferences in your browser. " +
            "Passwords are not saved."
    );
});

// Условия использования

getElement<HTMLElement>("terms-button").addEventListener("click", () => {
    alert(
        "Terms of Service\n\n" +
            "This website is an educational project. " +
            "Please do not enter real passwords or personal data."
    );
});

restoreSession();
