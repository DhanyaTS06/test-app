"use strict";

const STORAGE_KEY = "dailydebrief.entries.v1";
const THEME_KEY = "dailydebrief.theme";

const MOODS = {
  heavy: { label: "Heavy" },
  tough: { label: "Tough" },
  steady: { label: "Steady" },
  good: { label: "Good" },
  bright: { label: "Bright" },
};

const PROMPT_FIELDS = [
  { id: "wins", max: 500 },
  { id: "challenges", max: 500 },
  { id: "tomorrow", max: 240 },
];

const CHECK_ICON_SVG = `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="m5 12 4 4L19 6"></path>
  </svg>`;

const TRASH_ICON_SVG = `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"></path>
  </svg>`;

const EMPTY_ICON_SVG = `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M6 3h9l4 4v14H6z"></path>
    <path d="M14 3v5h5M9 13h6M9 17h4"></path>
  </svg>`;

const elements = {
  themeToggle: document.getElementById("themeToggle"),
  greeting: document.getElementById("greeting"),
  todayBadge: document.getElementById("todayBadge"),
  heroDay: document.getElementById("heroDay"),
  heroWeekday: document.getElementById("heroWeekday"),
  heroMonth: document.getElementById("heroMonth"),
  heroNote: document.getElementById("heroNote"),
  editorCard: document.getElementById("editorCard"),
  editorTitle: document.getElementById("editorTitle"),
  entrySubtitle: document.getElementById("entrySubtitle"),
  entryDate: document.getElementById("entryDate"),
  form: document.getElementById("debriefForm"),
  formMessage: document.getElementById("formMessage"),
  saveStatus: document.getElementById("saveStatus"),
  clearButton: document.getElementById("clearButton"),
  saveButtonLabel: document.getElementById("saveButtonLabel"),
  totalEntries: document.getElementById("totalEntries"),
  streakCount: document.getElementById("streakCount"),
  weekSummary: document.getElementById("weekSummary"),
  weekDays: document.getElementById("weekDays"),
  historyCount: document.getElementById("historyCount"),
  historyList: document.getElementById("historyList"),
  toast: document.getElementById("toast"),
};

let entries = loadEntries();
let selectedDate = toLocalISO(new Date());
let toastTimer = null;

function pad(number) {
  return String(number).padStart(2, "0");
}

function toLocalISO(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function parseISODate(iso) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function isValidISODate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const date = parseISODate(value);
  return !Number.isNaN(date.getTime()) && toLocalISO(date) === value;
}

function addDays(date, days) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

function todayISO() {
  return toLocalISO(new Date());
}

function formatDate(iso, options) {
  return new Intl.DateTimeFormat("en-US", options).format(parseISODate(iso));
}

function relativeDayLabel(iso) {
  const today = todayISO();
  const yesterday = toLocalISO(addDays(new Date(), -1));
  if (iso === today) return "Today";
  if (iso === yesterday) return "Yesterday";
  return formatDate(iso, { weekday: "short" });
}

function createElement(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function loadEntries() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    const byDate = new Map();
    for (const item of parsed) {
      if (!item || !isValidISODate(item.date)) continue;
      byDate.set(item.date, {
        date: item.date,
        mood: Object.hasOwn(MOODS, item.mood) ? item.mood : "steady",
        wins: typeof item.wins === "string" ? item.wins.slice(0, 500) : "",
        challenges: typeof item.challenges === "string" ? item.challenges.slice(0, 500) : "",
        tomorrow: typeof item.tomorrow === "string" ? item.tomorrow.slice(0, 240) : "",
        createdAt: typeof item.createdAt === "string" ? item.createdAt : "",
        updatedAt: typeof item.updatedAt === "string" ? item.updatedAt : "",
      });
    }

    return sortEntries([...byDate.values()]);
  } catch {
    return [];
  }
}

function saveEntries() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    return true;
  } catch {
    return false;
  }
}

function sortEntries(list) {
  return list.sort((a, b) => b.date.localeCompare(a.date));
}

function findEntry(dateISO) {
  return entries.find((entry) => entry.date === dateISO);
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  elements.toast.textContent = message;
  elements.toast.classList.add("is-visible");
  toastTimer = window.setTimeout(() => {
    elements.toast.classList.remove("is-visible");
  }, 3200);
}

function showFormError(message) {
  elements.formMessage.textContent = message;
  elements.formMessage.hidden = false;
}

function clearFormError() {
  elements.formMessage.textContent = "";
  elements.formMessage.hidden = true;
}

/* Theme */
function applyTheme(theme) {
  const resolved = theme === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = resolved;
  const nextLabel = resolved === "dark" ? "Switch to light theme" : "Switch to dark theme";
  elements.themeToggle.setAttribute("aria-label", nextLabel);
  elements.themeToggle.title = nextLabel;
}

function initTheme() {
  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem(THEME_KEY);
  } catch {
    savedTheme = null;
  }

  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

  elements.themeToggle.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    try {
      localStorage.setItem(THEME_KEY, nextTheme);
    } catch {
      // Theme still applies for the current session when storage is unavailable.
    }
  });
}

/* Header and date summary */
function renderHero() {
  const now = new Date();
  const hour = now.getHours();
  elements.greeting.textContent = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  elements.heroDay.textContent = String(now.getDate());
  elements.heroWeekday.textContent = formatDate(todayISO(), { weekday: "long" });
  elements.heroMonth.textContent = formatDate(todayISO(), { month: "long", year: "numeric" });

  const hasToday = Boolean(findEntry(todayISO()));
  elements.todayBadge.textContent = hasToday ? "Saved" : "Today";
  elements.todayBadge.classList.toggle("is-saved", hasToday);
  elements.heroNote.textContent = hasToday
    ? "Today's page is saved. Rest well."
    : "Your daily page is ready.";
}

/* Form state */
function getFormValues() {
  const moodInput = document.querySelector('input[name="mood"]:checked');
  return {
    mood: moodInput ? moodInput.value : "steady",
    wins: document.getElementById("wins").value.trim(),
    challenges: document.getElementById("challenges").value.trim(),
    tomorrow: document.getElementById("tomorrow").value.trim(),
  };
}

function setFormValues(entry) {
  const values = entry || { mood: "steady", wins: "", challenges: "", tomorrow: "" };
  document.getElementById("wins").value = values.wins;
  document.getElementById("challenges").value = values.challenges;
  document.getElementById("tomorrow").value = values.tomorrow;

  const mood = Object.hasOwn(MOODS, values.mood) ? values.mood : "steady";
  const moodInput = document.querySelector(`input[name="mood"][value="${mood}"]`);
  if (moodInput) moodInput.checked = true;

  updateCharacterCounts();
}

function isFormDirty() {
  const current = getFormValues();
  const saved = findEntry(selectedDate);
  if (!saved) {
    return current.mood !== "steady" || Boolean(current.wins || current.challenges || current.tomorrow);
  }
  return (
    current.mood !== saved.mood ||
    current.wins !== saved.wins.trim() ||
    current.challenges !== saved.challenges.trim() ||
    current.tomorrow !== saved.tomorrow.trim()
  );
}

function confirmDiscardChanges() {
  if (!isFormDirty()) return true;
  return window.confirm("You have unsaved changes. Discard them and switch dates?");
}

function updateCharacterCounts() {
  for (const field of PROMPT_FIELDS) {
    const input = document.getElementById(field.id);
    const counter = document.getElementById(`${field.id}Count`);
    counter.textContent = `${input.value.length} / ${field.max}`;
  }
}

function loadDateIntoEditor(dateISO) {
  selectedDate = dateISO;
  elements.entryDate.value = dateISO;
  const saved = findEntry(dateISO);
  setFormValues(saved);
  clearFormError();

  const isToday = dateISO === todayISO();
  const prettyDate = formatDate(dateISO, { month: "long", day: "numeric" });
  elements.editorTitle.textContent = isToday ? "Today's debrief" : `${prettyDate} debrief`;
  elements.entrySubtitle.textContent = saved
    ? isToday
      ? "Today's reflection is loaded. Edit and save to update it."
      : `Saved on ${formatDate(dateISO, { month: "short", day: "numeric" })}. Edit and save to update it.`
    : isToday
      ? "One page for today. Edit or add to it anytime."
      : `No debrief saved for ${prettyDate} yet.`;

  elements.saveButtonLabel.textContent = saved ? "Update debrief" : "Save debrief";
  elements.saveStatus.textContent = saved && saved.updatedAt
    ? `Last saved at ${formatTime(saved.updatedAt)}.`
    : "Your notes never leave this browser.";
}

function formatTime(isoTimestamp) {
  const date = new Date(isoTimestamp);
  if (Number.isNaN(date.getTime())) return "earlier";
  return date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

function handleFormSubmit(event) {
  event.preventDefault();
  clearFormError();

  const values = getFormValues();
  if (!values.wins && !values.challenges && !values.tomorrow) {
    showFormError("Write a few words in at least one reflection prompt before saving.");
    document.getElementById("wins").focus();
    return;
  }

  if (!isValidISODate(selectedDate) || selectedDate > todayISO()) {
    showFormError("Please choose today or an earlier date.");
    return;
  }

  const existing = findEntry(selectedDate);
  const nowIso = new Date().toISOString();
  const entry = {
    date: selectedDate,
    mood: Object.hasOwn(MOODS, values.mood) ? values.mood : "steady",
    wins: values.wins,
    challenges: values.challenges,
    tomorrow: values.tomorrow,
    createdAt: existing ? existing.createdAt || nowIso : nowIso,
    updatedAt: nowIso,
  };

  entries = sortEntries([...entries.filter((item) => item.date !== selectedDate), entry]);
  const persisted = saveEntries();

  loadDateIntoEditor(selectedDate);
  renderAllListsAndStats();
  elements.saveStatus.textContent = persisted
    ? `Last saved at ${formatTime(entry.updatedAt)}.`
    : "Saved for this session only (browser storage unavailable).";
  showToast(persisted ? (existing ? "Debrief updated." : "Debrief saved.") : "Saved for this session only.");
}

function handleClearForm() {
  const hadText = Boolean(getFormValues().wins || getFormValues().challenges || getFormValues().tomorrow);
  setFormValues(null);
  clearFormError();

  if (findEntry(selectedDate)) {
    elements.saveStatus.textContent = "Fields cleared. Saved entry is unchanged until you update it.";
    showToast(hadText ? "Fields cleared. Save to update the entry." : "Form reset to default mood.");
  } else {
    elements.saveStatus.textContent = "Your notes never leave this browser.";
    showToast("Form cleared.");
  }
}

/* Snapshot */
function calculateStreak() {
  const loggedDates = new Set(entries.map((entry) => entry.date));
  let cursor = parseISODate(todayISO());

  if (!loggedDates.has(toLocalISO(cursor))) {
    cursor = addDays(cursor, -1);
  }

  let streak = 0;
  while (loggedDates.has(toLocalISO(cursor))) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

function renderSnapshot() {
  elements.totalEntries.textContent = String(entries.length);
  elements.streakCount.textContent = String(calculateStreak());
  elements.weekDays.replaceChildren();

  const today = parseISODate(todayISO());
  const loggedDates = new Set(entries.map((entry) => entry.date));
  let loggedCount = 0;

  for (let offset = -6; offset <= 0; offset += 1) {
    const date = addDays(today, offset);
    const iso = toLocalISO(date);
    const isLogged = loggedDates.has(iso);
    if (isLogged) loggedCount += 1;

    const day = createElement("div", "week-day");
    if (isLogged) day.classList.add("is-logged");
    if (iso === todayISO()) day.classList.add("is-today");
    day.title = `${formatDate(iso, { weekday: "long", month: "short", day: "numeric" })}: ${isLogged ? "Logged" : "No entry"}`;

    const dot = createElement("span", "week-dot");
    if (isLogged) dot.innerHTML = CHECK_ICON_SVG;

    const label = createElement(
      "span",
      "week-label",
      new Intl.DateTimeFormat("en-US", { weekday: "narrow" }).format(date)
    );

    day.append(dot, label);
    elements.weekDays.append(day);
  }

  elements.weekSummary.textContent = `${loggedCount} of 7 days`;
}

/* History */
function renderHistory() {
  elements.historyCount.textContent = String(entries.length);
  elements.historyList.replaceChildren();

  if (entries.length === 0) {
    const empty = createElement("div", "empty-state");
    const iconWrap = createElement("div", "empty-state-icon");
    iconWrap.innerHTML = EMPTY_ICON_SVG;
    empty.append(
      iconWrap,
      createElement("p", "", "No debriefs yet"),
      createElement("p", "", "Save your first reflection to start a gentle record of your days.")
    );
    elements.historyList.append(empty);
    return;
  }

  for (const entry of entries) {
    const item = createElement("article", "history-item");
    const isActive = entry.date === selectedDate;
    if (isActive) item.classList.add("is-active");

    const openButton = createElement("button", "history-open");
    openButton.type = "button";
    openButton.dataset.openDate = entry.date;
    openButton.setAttribute("aria-label", `Open debrief for ${formatDate(entry.date, { month: "long", day: "numeric" })}`);
    if (isActive) openButton.setAttribute("aria-current", "date");

    const topRow = createElement("div", "history-item-top");
    const dateWrap = createElement("div");
    dateWrap.append(
      createElement("span", "history-date", formatDate(entry.date, { month: "short", day: "numeric" })),
      createElement("span", "history-day", relativeDayLabel(entry.date))
    );

    const moodInfo = MOODS[entry.mood] || MOODS.steady;
    const moodBadge = createElement("span", "mood-badge");
    moodBadge.append(
      createElement("span", `mood-dot mood-${entry.mood}`),
      createElement("span", "", moodInfo.label)
    );
    topRow.append(dateWrap, moodBadge);

    const previewText = entry.wins || entry.tomorrow || entry.challenges || "A moment of reflection.";
    const preview = createElement("p", "history-preview", previewText);
    openButton.append(topRow, preview);

    const deleteButton = createElement("button", "history-delete");
    deleteButton.type = "button";
    deleteButton.dataset.deleteDate = entry.date;
    deleteButton.setAttribute("aria-label", `Delete debrief for ${formatDate(entry.date, { month: "long", day: "numeric" })}`);
    deleteButton.title = "Delete debrief";
    deleteButton.innerHTML = TRASH_ICON_SVG;

    item.append(openButton, deleteButton);
    elements.historyList.append(item);
  }
}

function renderAllListsAndStats() {
  renderHero();
  renderSnapshot();
  renderHistory();
}

/* Events */
function handleDateChange() {
  const nextDate = elements.entryDate.value;
  if (!isValidISODate(nextDate) || nextDate > todayISO()) {
    showToast("Choose today or an earlier date.");
    elements.entryDate.value = selectedDate;
    return;
  }

  if (nextDate === selectedDate) return;

  if (!confirmDiscardChanges()) {
    elements.entryDate.value = selectedDate;
    return;
  }

  loadDateIntoEditor(nextDate);
  renderHistory();
}

function scrollToEditor() {
  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  elements.editorCard.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
}

function handleHistoryClick(event) {
  const deleteButton = event.target.closest("[data-delete-date]");
  if (deleteButton) {
    handleDelete(deleteButton.dataset.deleteDate);
    return;
  }

  const openButton = event.target.closest("[data-open-date]");
  if (!openButton) return;
  const nextDate = openButton.dataset.openDate;
  if (nextDate === selectedDate) {
    scrollToEditor();
    return;
  }

  if (!confirmDiscardChanges()) return;
  loadDateIntoEditor(nextDate);
  renderHistory();
  scrollToEditor();
}

function handleDelete(dateISO) {
  const entry = findEntry(dateISO);
  if (!entry) return;

  const label = formatDate(dateISO, { month: "long", day: "numeric" });
  if (!window.confirm(`Delete your debrief for ${label}? This cannot be undone.`)) return;

  entries = entries.filter((item) => item.date !== dateISO);
  const persisted = saveEntries();

  if (selectedDate === dateISO) {
    loadDateIntoEditor(selectedDate);
  }

  renderAllListsAndStats();
  showToast(persisted ? "Debrief deleted." : "Debrief removed for this session only.");
}

function init() {
  initTheme();
  elements.entryDate.max = todayISO();
  elements.entryDate.value = selectedDate;

  loadDateIntoEditor(selectedDate);
  renderAllListsAndStats();

  elements.form.addEventListener("submit", handleFormSubmit);
  elements.form.addEventListener("input", () => {
    updateCharacterCounts();
    if (!elements.formMessage.hidden) clearFormError();
  });
  elements.clearButton.addEventListener("click", handleClearForm);
  elements.entryDate.addEventListener("change", handleDateChange);
  elements.historyList.addEventListener("click", handleHistoryClick);
}

init();
