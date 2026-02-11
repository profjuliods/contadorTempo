const dateInput = document.getElementById("dateInput");
const startBtn = document.getElementById("startBtn");
const themeToggle = document.getElementById("themeToggle");

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

let interval;

/* =========================
   CONTADOR
========================= */

function calculateTimeDifference(targetDate) {
    const now = new Date();
    const diff = targetDate - now;

    if (diff <= 0) {
        clearInterval(interval);
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    return { days, hours, minutes, seconds };
}

function updateDisplay(time) {
    daysEl.textContent = time.days;
    hoursEl.textContent = time.hours;
    minutesEl.textContent = time.minutes;
    secondsEl.textContent = time.seconds;
}

function startCounter() {
    if (!dateInput.value) {
        alert("Selecione uma data e hora.");
        return;
    }

    const selectedDate = new Date(dateInput.value);
    clearInterval(interval);

    interval = setInterval(() => {
        const time = calculateTimeDifference(selectedDate);
        updateDisplay(time);
    }, 1000);
}

startBtn.addEventListener("click", startCounter);

/* =========================
   TEMA CLARO / ESCURO
========================= */

function applyTheme(theme) {
    if (theme === "light") {
        document.body.classList.add("light");
        themeToggle.textContent = "☀️";
    } else {
        document.body.classList.remove("light");
        themeToggle.textContent = "🌙";
    }
}

function toggleTheme() {
    const currentTheme = document.body.classList.contains("light")
        ? "dark"
        : "light";

    applyTheme(currentTheme);
    localStorage.setItem("theme", currentTheme);
}

themeToggle.addEventListener("click", toggleTheme);

// Carregar tema salvo ou detectar sistema
(function initTheme() {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme) {
        applyTheme(savedTheme);
    } else {
        const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
        applyTheme(prefersLight ? "light" : "dark");
    }
})();
