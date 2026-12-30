const greetingEl = document.getElementById("greeting");
const subtitleEl = document.getElementById("subtitle");
const formEl = document.getElementById("greet-form");
const nameInputEl = document.getElementById("name-input");
const resetBtnEl = document.getElementById("reset-btn");
const themeToggleEl = document.getElementById("theme-toggle");
const themeIconEl = document.getElementById("theme-icon");
const themeLabelEl = document.getElementById("theme-label");

const rootEl = document.documentElement;
let greetCount = 0;

function getEffectiveTheme() {
  const explicit = rootEl.getAttribute("data-theme");
  if (explicit === "light" || explicit === "dark") {
    return explicit;
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function syncThemeButton() {
  const isDark = getEffectiveTheme() === "dark";
  themeToggleEl.setAttribute("aria-pressed", String(isDark));
  themeIconEl.textContent = isDark ? "\u2600" : "\u263E";
  themeLabelEl.textContent = isDark ? "Light" : "Dark";
}

function updateGreeting(rawName) {
  const name = rawName.trim();
  const target = name || "World";
  greetingEl.textContent = `Hello, ${target}!`;
  document.title = `Hello, ${target}!`;

  if (name) {
    greetCount += 1;
    const times = greetCount === 1 ? "time" : "times";
    subtitleEl.textContent = `Nice to meet you, ${name}. Greeted ${greetCount} ${times} this session.`;
  } else {
    subtitleEl.textContent = "Welcome to your web app.";
  }
}

formEl.addEventListener("submit", (event) => {
  event.preventDefault();
  updateGreeting(nameInputEl.value);
});

resetBtnEl.addEventListener("click", () => {
  nameInputEl.value = "";
  greetCount = 0;
  updateGreeting("");
  nameInputEl.focus();
});

themeToggleEl.addEventListener("click", () => {
  const next = getEffectiveTheme() === "dark" ? "light" : "dark";
  rootEl.setAttribute("data-theme", next);
  syncThemeButton();
});

syncThemeButton();
