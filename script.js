// ===============================
// DOM ELEMENTS
// ===============================

const result = document.getElementById("PasswordResult");
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("clipboardBtn");

const lengthEl = document.getElementById("Passwordlength");
const uppercaseEl = document.getElementById("uppercase");
const lowercaseEl = document.getElementById("lowercase");
const numbersEl = document.getElementById("numbers");
const symbolsEl = document.getElementById("symbols");

const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");

const toast = document.getElementById("toast");
const themeSwitch = document.getElementById("themeSwitch");

// ===============================
// CHARACTER GENERATORS
// ===============================

function getRandomLower() {
    return String.fromCharCode(Math.floor(Math.random() * 26) + 97);
}

function getRandomUpper() {
    return String.fromCharCode(Math.floor(Math.random() * 26) + 65);
}

function getRandomNumber() {
    return String.fromCharCode(Math.floor(Math.random() * 10) + 48);
}

function getRandomSymbol() {
    const symbols = "!@#$%^&*(){}[]=<>/,.?";
    return symbols[Math.floor(Math.random() * symbols.length)];
}

const randomFunctions = {
    lower: getRandomLower,
    upper: getRandomUpper,
    number: getRandomNumber,
    symbol: getRandomSymbol
};

// ===============================
// GENERATE PASSWORD
// ===============================

generateBtn.addEventListener("click", () => {

    const length = parseInt(lengthEl.value);

    const hasLower = lowercaseEl.checked;
    const hasUpper = uppercaseEl.checked;
    const hasNumber = numbersEl.checked;
    const hasSymbol = symbolsEl.checked;

    const password = generatePassword(
        hasLower,
        hasUpper,
        hasNumber,
        hasSymbol,
        length
    );

    result.value = password;

    updateStrength(password);
});

function generatePassword(
    lower,
    upper,
    number,
    symbol,
    length
) {

    let generatedPassword = "";

    const typesCount =
        lower + upper + number + symbol;

    const typesArr = [
        { lower },
        { upper },
        { number },
        { symbol }
    ].filter(item => Object.values(item)[0]);

    if (typesCount === 0) {
        return "Select at least one option";
    }

    for (let i = 0; i < length; i += typesCount) {

        typesArr.forEach(type => {

            const funcName = Object.keys(type)[0];

            generatedPassword +=
                randomFunctions[funcName]();

        });

    }

    generatedPassword =
        generatedPassword.slice(0, length);

    generatedPassword =
        generatedPassword
            .split("")
            .sort(() => Math.random() - 0.5)
            .join("");

    return generatedPassword;
}

// ===============================
// PASSWORD STRENGTH
// ===============================

function updateStrength(password) {

    let score = 0;

    if (password.length >= 8) score++;
    if (password.length >= 12) score++;

    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    switch (true) {

        case score <= 2:
            strengthBar.style.width = "30%";
            strengthBar.style.background = "#ef4444";
            strengthText.textContent =
                "Strength: Weak";
            break;

        case score <= 4:
            strengthBar.style.width = "65%";
            strengthBar.style.background = "#f59e0b";
            strengthText.textContent =
                "Strength: Medium";
            break;

        default:
            strengthBar.style.width = "100%";
            strengthBar.style.background = "#10b981";
            strengthText.textContent =
                "Strength: Strong";
    }
}

// ===============================
// COPY PASSWORD
// ===============================

copyBtn.addEventListener("click", async () => {

    const password = result.value;

    if (!password ||
        password ===
        "Select at least one option") {
        return;
    }

    try {

        await navigator.clipboard
            .writeText(password);

        showToast("Password Copied!");

    } catch (error) {

        console.error(error);

        showToast("Copy Failed");

    }
});

// ===============================
// TOAST
// ===============================

function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove("show");

    }, 2000);
}

// ===============================
// DARK MODE
// ===============================

const savedTheme =
    localStorage.getItem("theme");

if (savedTheme === "dark") {

    document.documentElement
        .setAttribute(
            "data-theme",
            "dark"
        );

    themeSwitch.checked = true;
}

themeSwitch.addEventListener(
    "change",
    () => {

        if (themeSwitch.checked) {

            document.documentElement
                .setAttribute(
                    "data-theme",
                    "dark"
                );

            localStorage.setItem(
                "theme",
                "dark"
            );

        } else {

            document.documentElement
                .removeAttribute(
                    "data-theme"
                );

            localStorage.setItem(
                "theme",
                "light"
            );
        }
    }
);

// ===============================
// AUTO GENERATE FIRST PASSWORD
// ===============================

window.addEventListener("load", () => {

    generateBtn.click();

});