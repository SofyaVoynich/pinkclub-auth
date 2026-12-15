const form = document.getElementById("login-form");
const email = document.getElementById("email");
const password = document.getElementById("password");
const remember = document.getElementById("remember");

const emailError = document.getElementById("email-error");
const passwordError = document.getElementById("password-error");

const message = document.getElementById("message");
const loginButton = document.getElementById("login-button");
const loginCard = document.getElementById("login-card");

const dashboard = document.getElementById("dashboard");
const userEmail = document.getElementById("user-email");
const logoutButton = document.getElementById("logout-button");

const togglePassword = document.getElementById("toggle-password");
const themeButton = document.getElementById("theme-button");


const correctEmail = "demo@example.com";
const correctPassword = "Demo1234";


function validateEmail(value) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(value);
}


function validatePassword(value) {
    return value.length >= 8 &&
           /[A-Z]/.test(value) &&
           /[0-9]/.test(value);
}


function showMessage(text, type) {
    message.textContent = text;
    message.className = "message " + type + "-message";
}


function showError(input, errorElement, text) {
    input.setAttribute("aria-invalid", "true");
    errorElement.textContent = text;

    input.classList.remove("shake");

    void input.offsetWidth;

    input.classList.add("shake");
}


function clearErrors() {
    emailError.textContent = "";
    passwordError.textContent = "";

    email.removeAttribute("aria-invalid");
    password.removeAttribute("aria-invalid");

    message.textContent = "";
    message.className = "message";
}


function openDashboard(address) {
    loginCard.hidden = true;
    dashboard.hidden = false;

    userEmail.textContent = address;

    password.value = "";
    logoutButton.focus();
}


function saveSession(address) {
    localStorage.removeItem("authSession");
    sessionStorage.removeItem("authSession");

    const session = {
        email: address,
        authorized: true
    };

    if (remember.checked) {
        localStorage.setItem(
            "authSession",
            JSON.stringify(session)
        );
    } else {
        sessionStorage.setItem(
            "authSession",
            JSON.stringify(session)
        );
    }
}


function restoreSession() {
    const savedSession =
        localStorage.getItem("authSession") ||
        sessionStorage.getItem("authSession");

    if (savedSession) {
        try {
            const session = JSON.parse(savedSession);

            if (
                session.authorized === true &&
                typeof session.email === "string"
            ) {
                openDashboard(session.email);
            }
        } catch {
            localStorage.removeItem("authSession");
            sessionStorage.removeItem("authSession");
        }
    }
}

//Конфетти при успешном входе

function createConfetti() {
    if (
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches
    ) {
        return;
    }

    const container = document.getElementById("confetti");

    const colors = [
        "#edb8d0",
        "#bcd4ef",
        "#d8c4eb",
        "#f9dce9",
        "#fff2d7"
    ];

    for (let i = 0; i < 60; i++) {
        const piece = document.createElement("div");

        piece.className = "confetti-piece";

        piece.style.left = Math.random() * 100 + "%";

        piece.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.animationDelay =
            Math.random() * 0.8 + "s";

        piece.style.animationDuration =
            2 + Math.random() * 2 + "s";

        container.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, 5000);
    }
}


//Обработка отправки формы

form.addEventListener("submit", function (event) {
    event.preventDefault();

    clearErrors();

    const enteredEmail = email.value.trim().toLowerCase();
    const enteredPassword = password.value;

    let isValid = true;

    if (!validateEmail(enteredEmail)) {
        showError(
            email,
            emailError,
            "Please enter a valid email address."
        );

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
        const firstInvalid =
            form.querySelector('[aria-invalid="true"]');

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

        if (
            enteredEmail === correctEmail &&
            enteredPassword === correctPassword
        ) {
            saveSession(enteredEmail);

            openDashboard(enteredEmail);

            createConfetti();
        } else {
            showMessage(
                "Incorrect email or password.",
                "error"
            );
        }
    }, 1000);
});
//Показ пароля

togglePassword.addEventListener("click", () => {
    const isHidden = password.type === "password";

    password.type = isHidden ? "text" : "password";

    togglePassword.setAttribute(
        "aria-pressed",
        String(isHidden)
    );

    togglePassword.setAttribute(
        "aria-label",
        isHidden ? "Hide password" : "Show password"
    );
});



email.addEventListener("input", () => {
    emailError.textContent = "";
    email.removeAttribute("aria-invalid");
    message.textContent = "";
});

password.addEventListener("input", () => {
    passwordError.textContent = "";
    password.removeAttribute("aria-invalid");
    message.textContent = "";
});


function applyTheme(isDark) {
    document.body.classList.toggle("dark", isDark);

    themeButton.textContent = isDark ? "☀" : "☾";

    themeButton.setAttribute(
        "aria-pressed",
        String(isDark)
    );

    themeButton.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
    );
}

themeButton.addEventListener("click", () => {
    const isDark =
        !document.body.classList.contains("dark");

    applyTheme(isDark);

    localStorage.setItem(
        "theme",
        isDark ? "dark" : "light"
    );
});

applyTheme(localStorage.getItem("theme") === "dark");
const socialButtons =
    document.querySelectorAll(".social-button");

socialButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const provider = button.dataset.provider;

        showMessage(
            provider + " sign-in is a demo. No external account is connected.",
            "success"
        );
    });
});
//Восстановление пароля
document
    .getElementById("forgot-password")
    .addEventListener("click", () => {
        showMessage(
            "Demo account: demo@example.com / Demo1234",
            "success"
        );
    });
//Выход 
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
document
    .getElementById("privacy-button")
    .addEventListener("click", () => {
        alert(
            "Privacy Policy\n\n" +
            "This educational project stores only demo session " +
            "information and theme preferences in your browser. " +
            "Passwords are not saved."
        );
    });
//Условия использования

document
    .getElementById("terms-button")
    .addEventListener("click", () => {
        alert(
            "Terms of Service\n\n" +
            "This website is an educational project. " +
            "Please do not enter real passwords or personal data."
        );
    });

restoreSession();