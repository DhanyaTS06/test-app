const STORIES = [
  {
    id: 1,
    category: "World",
    title: "Coastal cities adopt shared early-warning systems",
    summary: "New regional networks are helping coastal communities coordinate storm readiness and share real-time alerts.",
    source: "Global Desk",
    minutes: 3,
    body: [
      "Several coastal regions have begun linking their weather monitoring stations into shared early-warning networks, allowing smaller towns to receive alerts at the same time as major cities.",
      "The systems combine satellite data, tide gauges, and local sensors. Emergency planners say the biggest benefit is consistency: residents receive clear guidance through a single channel instead of conflicting local messages.",
      "Officials behind the initiative emphasize that technology is only half the equation. Regular community drills and multilingual alerts remain central to the rollout."
    ]
  },
  {
    id: 2,
    category: "Tech",
    title: "Offline-first apps are changing how we build for the web",
    summary: "Developers are leaning on local storage and caching so everyday tools stay fast and reliable without a connection.",
    source: "Tech Weekly",
    minutes: 2,
    body: [
      "A growing number of lightweight web apps are designed to work completely offline first, syncing only when a connection is available.",
      "For users, this means faster load times and fewer interruptions. For developers, it means thinking carefully about where data lives and how conflicts are resolved.",
      "Simple technologies such as localStorage, IndexedDB, and service workers are at the heart of this shift — no large frameworks required."
    ]
  },
  {
    id: 3,
    category: "Business",
    title: "Small businesses simplify their supply chains",
    summary: "Shorter supplier lists and regional partnerships are helping independent shops cut delays and predict costs.",
    source: "Market Brief",
    minutes: 3,
    body: [
      "Independent retailers and small manufacturers are trimming long international supplier chains in favor of fewer, closer partners.",
      "Analysts say the approach trades a little price flexibility for far greater reliability. Shorter shipping routes make delivery windows easier to promise and keep.",
      "Many businesses are pairing these partnerships with modest buffer stock of their best-selling items rather than holding large warehouses of inventory."
    ]
  },
  {
    id: 4,
    category: "Science",
    title: "Urban gardens show measurable cooling effects",
    summary: "Neighborhood green spaces can noticeably lower street-level temperatures during warm afternoons.",
    source: "Science Daily",
    minutes: 4,
    body: [
      "Researchers measuring temperatures across several neighborhoods found that blocks with mature trees and community gardens stayed cooler than surrounding paved streets during peak afternoon heat.",
      "The cooling effect comes from both shade and evapotranspiration — moisture released by plants as they grow.",
      "The study's authors note that small, well-maintained pockets of greenery distributed throughout a neighborhood perform better than a single isolated park."
    ]
  },
  {
    id: 5,
    category: "Culture",
    title: "Local libraries revive the art of slow reading",
    summary: "Quiet reading hours and phone-free lounges are drawing new visitors of all ages back through the doors.",
    source: "Culture Corner",
    minutes: 2,
    body: [
      "Libraries are experimenting with dedicated quiet hours, comfortable reading lounges, and curated book bundles designed to be read in a single sitting.",
      "Early attendance numbers suggest strong demand for spaces where people can step away from notifications for an hour.",
      "Organizers say the appeal is simple: a welcoming chair, good light, and a curated shelf remove the pressure of choosing what to read next."
    ]
  },
  {
    id: 6,
    category: "Tech",
    title: "Accessible design becomes a default checklist item",
    summary: "Product teams are treating keyboard navigation, contrast, and clear labels as day-one requirements.",
    source: "Tech Weekly",
    minutes: 3,
    body: [
      "More product teams are folding accessibility checks into their regular design reviews rather than treating them as a final polish step.",
      "Practices such as semantic HTML, visible focus states, sufficient color contrast, and descriptive button labels catch most issues early.",
      "Designers say the payoff extends beyond assistive technology: clearer interfaces tend to be easier for everyone to use."
    ]
  },
  {
    id: 7,
    category: "Business",
    title: "Four-day workweek pilots report steady output",
    summary: "Participating teams cite better focus and fewer status meetings as keys to maintaining productivity.",
    source: "Market Brief",
    minutes: 3,
    body: [
      "Organizations wrapping up six-month four-day week pilots report that overall output held steady or improved in most teams.",
      "Managers interviewed for the pilots pointed to shorter status meetings and clearer weekly priorities as the main drivers of the change.",
      "Not every team adopted the same schedule: some chose a rotating day off while others closed every Friday."
    ]
  },
  {
    id: 8,
    category: "World",
    title: "Rail networks expand scenic weekend routes",
    summary: "Regional operators are adding weekend trains aimed at day-trippers and small-town tourism.",
    source: "Global Desk",
    minutes: 2,
    body: [
      "Rail operators in several regions are adding extra weekend trains on scenic lines that previously ran only a handful of services a day.",
      "Tourism boards in smaller towns say direct train access makes it easier for visitors to spend a day exploring local shops, trails, and cafes without driving.",
      "Tickets on the new services are priced comparably to regional commuter fares."
    ]
  },
  {
    id: 9,
    category: "Science",
    title: "Citizen scientists map the soundscape of urban birds",
    summary: "Volunteers using smartphone recordings are helping researchers track how bird populations shift with the seasons.",
    source: "Science Daily",
    minutes: 3,
    body: [
      "A community science project has gathered thousands of short audio recordings from parks, balconies, and street corners to track bird activity throughout the year.",
      "Volunteers submit clips with a date and general location; researchers then verify species calls and map patterns over time.",
      "Early findings highlight how green corridors help birds move through dense city neighborhoods."
    ]
  }
];

const CATEGORIES = ["All", ...new Set(STORIES.map((story) => story.category))];
const TOPIC_CATEGORIES = CATEGORIES.filter((cat) => cat !== "All");

const MOODS = [
  { id: "happy", label: "Happy", emoji: "😊" },
  { id: "calm", label: "Calm", emoji: "😌" },
  { id: "okay", label: "Okay", emoji: "🙂" },
  { id: "tired", label: "Tired", emoji: "😴" },
  { id: "stressed", label: "Stressed", emoji: "😣" }
];

const VIEW_SLUGS = {
  dashboard: "dashboard",
  reflection: "daily-reflection",
  diary: "my-diary",
  weekly: "weekly-summary",
  priorities: "tomorrows-priorities"
};

const SAVED_KEY = "dailybrief.saved.v1";
const READ_KEY = "dailybrief.read.v1";
const THEME_KEY = "dailybrief.theme";
const REFLECTIONS_KEY = "dailybrief.reflections.v1";
const PRIORITIES_KEY = "dailybrief.priorities.v1";

/* ---------- Storage & date helpers ---------- */
function loadStoredIds(key) {
  try {
    const raw = JSON.parse(localStorage.getItem(key));
    return Array.isArray(raw) ? raw.filter((id) => STORIES.some((s) => s.id === id)) : [];
  } catch {
    return [];
  }
}

function saveStoredIds(key, ids) {
  try {
    localStorage.setItem(key, JSON.stringify(ids));
  } catch {
    // Ignore storage errors (e.g. private browsing).
  }
}

function loadJson(key, fallback) {
  try {
    const raw = JSON.parse(localStorage.getItem(key));
    return raw && typeof raw === "object" ? raw : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function loadPriorities() {
  try {
    const raw = JSON.parse(localStorage.getItem(PRIORITIES_KEY));
    if (!Array.isArray(raw)) return [];
    return raw
      .filter((item) => item && typeof item.text === "string")
      .map((item) => {
        const clean = {
          id: String(item.id),
          text: item.text,
          done: Boolean(item.done)
        };
        if (typeof item.createdAt === "string" && item.createdAt) {
          clean.createdAt = item.createdAt;
        }
        if (typeof item.updatedAt === "string" && item.updatedAt) {
          clean.updatedAt = item.updatedAt;
        }
        if (item.source && typeof item.source === "object" && typeof item.source.label === "string") {
          clean.source = {
            type: typeof item.source.type === "string" ? item.source.type : "insight",
            date: isValidDateKey(item.source.date) ? item.source.date : "",
            label: item.source.label,
            key: typeof item.source.key === "string" ? item.source.key : ""
          };
        }
        return clean;
      });
  } catch {
    return [];
  }
}

function toDateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getTodayKey() {
  return toDateKey(new Date());
}

function parseDateKey(key) {
  return new Date(`${key}T12:00:00`);
}

function formatDisplayDate(key, options = { weekday: "long", month: "short", day: "numeric", year: "numeric" }) {
  return parseDateKey(key).toLocaleDateString(undefined, options);
}

function findMood(id) {
  return MOODS.find((m) => m.id === id) || null;
}

function formatFullReflectionDate(dateKey) {
  return formatDisplayDate(dateKey, {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric"
  });
}

function isValidDateKey(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = parseDateKey(value);
  return !Number.isNaN(parsed.getTime()) && toDateKey(parsed) === value;
}

function normalizeReflectionEntry(rawEntry, fallbackDate = "") {
  if (!rawEntry || typeof rawEntry !== "object") return null;
  const date = isValidDateKey(rawEntry.date) ? rawEntry.date : fallbackDate;
  if (!isValidDateKey(date)) return null;

  const rawAnswers = rawEntry.answers && typeof rawEntry.answers === "object" ? rawEntry.answers : {};
  const pickAnswer = (primary, fallback) => {
    if (typeof primary === "string" && primary.trim()) return primary;
    if (typeof fallback === "string" && fallback.trim()) return fallback;
    return typeof primary === "string" ? primary : "";
  };
  const wins = pickAnswer(rawEntry.wins, rawAnswers.whatWentWell);
  const challenges = pickAnswer(rawEntry.challenges, rawAnswers.whatDidNotGoWell);
  const note = pickAnswer(rawEntry.note, rawAnswers.whatCanIImproveTomorrow);
  const mood = typeof rawEntry.mood === "string" ? rawEntry.mood : "";
  const savedAt =
    typeof rawEntry.savedAt === "string" && rawEntry.savedAt
      ? rawEntry.savedAt
      : new Date().toISOString();
  const createdAt =
    typeof rawEntry.createdAt === "string" && rawEntry.createdAt
      ? rawEntry.createdAt
      : savedAt;
  const updatedAt =
    typeof rawEntry.updatedAt === "string" && rawEntry.updatedAt
      ? rawEntry.updatedAt
      : savedAt;

  return {
    date,
    dateLabel: formatFullReflectionDate(date),
    mood,
    wins,
    challenges,
    note,
    answers: {
      whatWentWell: wins,
      whatDidNotGoWell: challenges,
      whatCanIImproveTomorrow: note
    },
    createdAt,
    savedAt,
    updatedAt
  };
}

/* ---------- State & DOM references ---------- */
function loadStoredReflections() {
  const savedRaw = loadJson(REFLECTIONS_KEY, {});
  const result = {};
  const entries =
    Array.isArray(savedRaw)
      ? savedRaw.map((rawEntry) => [rawEntry && typeof rawEntry.date === "string" ? rawEntry.date : "", rawEntry])
      : savedRaw && typeof savedRaw === "object"
        ? Object.entries(savedRaw)
        : [];

  entries.forEach(([key, rawEntry]) => {
    const normalized = normalizeReflectionEntry(rawEntry, key);
    if (!normalized) return;
    const prev = result[normalized.date];
    if (!prev || String(normalized.savedAt) >= String(prev.savedAt)) {
      result[normalized.date] = normalized;
    }
  });
  return result;
}

const initialReflections = loadStoredReflections();

const state = {
  view: "dashboard",
  category: "All",
  search: "",
  savedOnly: false,
  savedIds: loadStoredIds(SAVED_KEY),
  readIds: loadStoredIds(READ_KEY),
  activeStoryId: null,
  reflections: initialReflections,
  reflectionMood: "",
  diaryQuickFilter: "",
  pendingDeleteDate: "",
  weeklyOffset: 0,
  weeklySelectedCategory: "",
  priorityInsightFilter: "all",
  priorityStatusFilter: "all",
  editingPriorityId: "",
  dashEditingPriorityId: "",
  priorityDraftSource: null,
  expandedDiary: new Set(),
  priorities: loadPriorities()
};

const els = {
  welcomeScreen: document.getElementById("welcomeScreen"),
  startReflectionBtn: document.getElementById("startReflectionBtn"),
  welcomeDiaryLink: document.getElementById("welcomeDiaryLink"),
  welcomeDiaryCount: document.getElementById("welcomeDiaryCount"),
  appShell: document.getElementById("appShell"),
  mainContent: document.getElementById("mainContent"),
  brandHomeLink: document.getElementById("brandHomeLink"),
  headerDate: document.getElementById("headerDate"),
  heroDateText: document.getElementById("heroDateText"),
  todayDateCard: document.getElementById("todayDateCard"),
  dateText: document.getElementById("dateText"),
  greeting: document.getElementById("greeting"),
  statStories: document.getElementById("statStories"),
  statMinutes: document.getElementById("statMinutes"),
  themeToggle: document.getElementById("themeToggle"),
  searchInput: document.getElementById("searchInput"),
  savedNavLink: document.getElementById("savedNavLink"),
  savedCount: document.getElementById("savedCount"),
  categoryTabs: document.getElementById("categoryTabs"),
  progressPercent: document.getElementById("progressPercent"),
  progressBar: document.getElementById("progressBar"),
  progressFill: document.getElementById("progressFill"),
  progressNote: document.getElementById("progressNote"),
  progressActionBtn: document.getElementById("progressActionBtn"),
  feedTitle: document.getElementById("feedTitle"),
  resultsStatus: document.getElementById("resultsStatus"),
  clearFiltersBtn: document.getElementById("clearFiltersBtn"),
  featuredCard: document.getElementById("featuredCard"),
  storiesGrid: document.getElementById("storiesGrid"),
  emptyState: document.getElementById("emptyState"),
  emptyStateTitle: document.getElementById("emptyStateTitle"),
  emptyStateText: document.getElementById("emptyStateText"),
  resetFiltersBtn: document.getElementById("resetFiltersBtn"),
  backToTop: document.getElementById("backToTop"),
  sideSavedCount: document.getElementById("sideSavedCount"),
  savedList: document.getElementById("savedList"),
  savedEmpty: document.getElementById("savedEmpty"),
  topicList: document.getElementById("topicList"),
  dashDateMonth: document.getElementById("dashDateMonth"),
  dashDateDay: document.getElementById("dashDateDay"),
  dashDateWeekday: document.getElementById("dashDateWeekday"),
  dashDateFull: document.getElementById("dashDateFull"),
  dashHeroReflectBtn: document.getElementById("dashHeroReflectBtn"),
  dashHeroDiaryBtn: document.getElementById("dashHeroDiaryBtn"),
  dashReflectionStatus: document.getElementById("dashReflectionStatus"),
  dashReflectionPercent: document.getElementById("dashReflectionPercent"),
  dashReflectionParts: document.getElementById("dashReflectionParts"),
  dashReflectionBar: document.getElementById("dashReflectionBar"),
  dashReflectionFill: document.getElementById("dashReflectionFill"),
  dashWeekProgressText: document.getElementById("dashWeekProgressText"),
  dashContinueBtn: document.getElementById("dashContinueBtn"),
  dashCompletedTotal: document.getElementById("dashCompletedTotal"),
  dashCompletedCaption: document.getElementById("dashCompletedCaption"),
  dashCompletedWeekText: document.getElementById("dashCompletedWeekText"),
  dashPatternsBtn: document.getElementById("dashPatternsBtn"),
  dashStatDiaryBtn: document.getElementById("dashStatDiaryBtn"),
  dashTaskStatus: document.getElementById("dashTaskStatus"),
  dashTaskPercent: document.getElementById("dashTaskPercent"),
  dashTaskBar: document.getElementById("dashTaskBar"),
  dashTaskFill: document.getElementById("dashTaskFill"),
  dashUpcomingCount: document.getElementById("dashUpcomingCount"),
  dashUpcomingCaption: document.getElementById("dashUpcomingCaption"),
  dashPrioritySummaryText: document.getElementById("dashPrioritySummaryText"),
  dashStatPrioritiesBtn: document.getElementById("dashStatPrioritiesBtn"),
  dashCompletedBadge: document.getElementById("dashCompletedBadge"),
  dashCompletedList: document.getElementById("dashCompletedList"),
  dashCompletedEmpty: document.getElementById("dashCompletedEmpty"),
  dashFirstReflectionBtn: document.getElementById("dashFirstReflectionBtn"),
  dashViewAllDiaryBtn: document.getElementById("dashViewAllDiaryBtn"),
  dashUpcomingBadge: document.getElementById("dashUpcomingBadge"),
  dashManagePrioritiesBtn: document.getElementById("dashManagePrioritiesBtn"),
  dashPrioritiesForDate: document.getElementById("dashPrioritiesForDate"),
  dashPriorityForm: document.getElementById("dashPriorityForm"),
  dashPriorityInput: document.getElementById("dashPriorityInput"),
  dashPrioritiesList: document.getElementById("dashPrioritiesList"),
  dashPrioritiesEmpty: document.getElementById("dashPrioritiesEmpty"),
  dashPrioritiesEmptyText: document.getElementById("dashPrioritiesEmptyText"),
  dashPrioritiesFootNote: document.getElementById("dashPrioritiesFootNote"),
  reflectionDate: document.getElementById("reflectionDate"),
  moodGroup: document.getElementById("moodGroup"),
  promptWins: document.getElementById("promptWins"),
  promptChallenges: document.getElementById("promptChallenges"),
  promptNote: document.getElementById("promptNote"),
  errorWins: document.getElementById("errorWins"),
  errorChallenges: document.getElementById("errorChallenges"),
  errorNote: document.getElementById("errorNote"),
  reflectionEditBanner: document.getElementById("reflectionEditBanner"),
  reflectionEditText: document.getElementById("reflectionEditText"),
  reflectionUnsavedPill: document.getElementById("reflectionUnsavedPill"),
  cancelEditReflectionBtn: document.getElementById("cancelEditReflectionBtn"),
  saveReflectionBtn: document.getElementById("saveReflectionBtn"),
  reflectionToPriorityBtn: document.getElementById("reflectionToPriorityBtn"),
  viewDiaryBtn: document.getElementById("viewDiaryBtn"),
  reflectionStatus: document.getElementById("reflectionStatus"),
  reflectionTimerCard: document.getElementById("reflectionTimerCard"),
  timerDisplay: document.getElementById("timerDisplay"),
  timerRingProgress: document.getElementById("timerRingProgress"),
  timerStatus: document.getElementById("timerStatus"),
  timerStartBtn: document.getElementById("timerStartBtn"),
  timerPauseBtn: document.getElementById("timerPauseBtn"),
  timerResetBtn: document.getElementById("timerResetBtn"),
  diarySearch: document.getElementById("diarySearch"),
  diarySearchClear: document.getElementById("diarySearchClear"),
  diaryCount: document.getElementById("diaryCount"),
  diaryFilterStatus: document.getElementById("diaryFilterStatus"),
  diaryFilterText: document.getElementById("diaryFilterText"),
  diaryFilterClear: document.getElementById("diaryFilterClear"),
  diaryNotice: document.getElementById("diaryNotice"),
  diaryWriteBtn: document.getElementById("diaryWriteBtn"),
  diaryList: document.getElementById("diaryList"),
  diaryEmpty: document.getElementById("diaryEmpty"),
  writeFirstEntryBtn: document.getElementById("writeFirstEntryBtn"),
  weeklyRange: document.getElementById("weeklyRange"),
  weeklyPrevBtn: document.getElementById("weeklyPrevBtn"),
  weeklyThisBtn: document.getElementById("weeklyThisBtn"),
  weeklyNextBtn: document.getElementById("weeklyNextBtn"),
  statWeeklyEntries: document.getElementById("statWeeklyEntries"),
  statWeeklyEntriesNote: document.getElementById("statWeeklyEntriesNote"),
  statStreak: document.getElementById("statStreak"),
  statTopMood: document.getElementById("statTopMood"),
  statWords: document.getElementById("statWords"),
  weeklyCompletionText: document.getElementById("weeklyCompletionText"),
  weeklyCompletionPct: document.getElementById("weeklyCompletionPct"),
  weeklyCompletionBar: document.getElementById("weeklyCompletionBar"),
  weeklyCompletionFill: document.getElementById("weeklyCompletionFill"),
  weeklyDayGrid: document.getElementById("weeklyDayGrid"),
  weeklyAnalysisSummary: document.getElementById("weeklyAnalysisSummary"),
  weeklyRecurringCount: document.getElementById("weeklyRecurringCount"),
  weeklyAnalysisBody: document.getElementById("weeklyAnalysisBody"),
  weeklyRecurringSection: document.getElementById("weeklyRecurringSection"),
  weeklyClearCategoryBtn: document.getElementById("weeklyClearCategoryBtn"),
  weeklyRecurringCategories: document.getElementById("weeklyRecurringCategories"),
  weeklyOnceSection: document.getElementById("weeklyOnceSection"),
  weeklyOnceCategories: document.getElementById("weeklyOnceCategories"),
  weeklyMatchResults: document.getElementById("weeklyMatchResults"),
  weeklyMatchHeading: document.getElementById("weeklyMatchHeading"),
  weeklyMatchCount: document.getElementById("weeklyMatchCount"),
  weeklyMatchList: document.getElementById("weeklyMatchList"),
  weeklyAnalysisEmpty: document.getElementById("weeklyAnalysisEmpty"),
  weeklyKeywordsList: document.getElementById("weeklyKeywordsList"),
  weeklyChallengesCount: document.getElementById("weeklyChallengesCount"),
  weeklyChallengeThemes: document.getElementById("weeklyChallengeThemes"),
  weeklyChallengeThemesNote: document.getElementById("weeklyChallengeThemesNote"),
  weeklyChallengesList: document.getElementById("weeklyChallengesList"),
  weeklyChallengesEmpty: document.getElementById("weeklyChallengesEmpty"),
  weeklyAchievementsCount: document.getElementById("weeklyAchievementsCount"),
  weeklyAchievementThemes: document.getElementById("weeklyAchievementThemes"),
  weeklyAchievementThemesNote: document.getElementById("weeklyAchievementThemesNote"),
  weeklyAchievementsList: document.getElementById("weeklyAchievementsList"),
  weeklyAchievementsEmpty: document.getElementById("weeklyAchievementsEmpty"),
  moodBreakdown: document.getElementById("moodBreakdown"),
  weeklyHighlights: document.getElementById("weeklyHighlights"),
  weeklyEmpty: document.getElementById("weeklyEmpty"),
  weeklyEmptyText: document.getElementById("weeklyEmptyText"),
  weeklyStartBtn: document.getElementById("weeklyStartBtn"),
  priorityDateLabel: document.getElementById("priorityDateLabel"),
  priorityForm: document.getElementById("priorityForm"),
  priorityInput: document.getElementById("priorityInput"),
  priorityDraftHint: document.getElementById("priorityDraftHint"),
  priorityDraftHintText: document.getElementById("priorityDraftHintText"),
  priorityDraftCancelBtn: document.getElementById("priorityDraftCancelBtn"),
  priorityNotice: document.getElementById("priorityNotice"),
  priorityList: document.getElementById("priorityList"),
  priorityEmpty: document.getElementById("priorityEmpty"),
  prioritySummary: document.getElementById("prioritySummary"),
  priorityFilterAll: document.getElementById("priorityFilterAll"),
  priorityFilterActive: document.getElementById("priorityFilterActive"),
  priorityFilterCompleted: document.getElementById("priorityFilterCompleted"),
  clearCompletedBtn: document.getElementById("clearCompletedBtn"),
  priorityInsightsSub: document.getElementById("priorityInsightsSub"),
  priorityInsightsCount: document.getElementById("priorityInsightsCount"),
  priorityInsightsList: document.getElementById("priorityInsightsList"),
  priorityInsightsEmpty: document.getElementById("priorityInsightsEmpty"),
  priorityInsightsEmptyText: document.getElementById("priorityInsightsEmptyText"),
  priorityWriteReflectionBtn: document.getElementById("priorityWriteReflectionBtn"),
  footerSavedLink: document.getElementById("footerSavedLink"),
  copyrightText: document.getElementById("copyrightText"),
  storyDialog: document.getElementById("storyDialog"),
  dialogCategory: document.getElementById("dialogCategory"),
  dialogTitle: document.getElementById("dialogTitle"),
  dialogMeta: document.getElementById("dialogMeta"),
  dialogBody: document.getElementById("dialogBody"),
  dialogCloseBtn: document.getElementById("dialogCloseBtn"),
  dialogSaveBtn: document.getElementById("dialogSaveBtn")
};

/* ---------- Theme ---------- */
function initTheme() {
  let saved = "light";
  try {
    saved = localStorage.getItem(THEME_KEY) || "light";
  } catch {
    saved = "light";
  }
  applyTheme(saved);
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const label = theme === "dark" ? "Switch to soft dusk theme" : "Switch to twilight night theme";
  els.themeToggle.setAttribute("aria-label", label);
  els.themeToggle.title = label;
}

/* ---------- Navigation & views ---------- */
function viewFromHash() {
  const slug = window.location.hash.replace(/^#/, "");
  const entry = Object.entries(VIEW_SLUGS).find(([, value]) => value === slug);
  return entry ? entry[0] : "dashboard";
}

function switchView(view, { updateHash = true, scroll = true } = {}) {
  if (!Object.prototype.hasOwnProperty.call(VIEW_SLUGS, view)) view = "dashboard";
  if (view !== "diary") state.pendingDeleteDate = "";
  if (view !== "priorities") state.editingPriorityId = "";
  if (view !== "dashboard") state.dashEditingPriorityId = "";
  state.view = view;

  document.querySelectorAll("[data-view-section]").forEach((section) => {
    section.hidden = section.dataset.viewSection !== view;
  });

  if (view === "dashboard") renderDashboardOverview();
  if (view === "reflection") {
    if (!els.reflectionDate.value) els.reflectionDate.value = getTodayKey();
    if (els.reflectionDate.value !== reflectionFormDate) {
      loadReflectionForDate(els.reflectionDate.value);
    } else {
      syncReflectionEditModeUI();
    }
  }
  if (view === "diary") renderDiary();
  if (view === "weekly") renderWeeklySummary();
  if (view === "priorities") renderPriorities();

  updateNavActiveState();

  if (updateHash) {
    const targetHash = "#" + VIEW_SLUGS[view];
    if (window.location.hash !== targetHash) {
      try {
        history.pushState({ view }, "", targetHash);
      } catch {
        // Ignore history errors on restricted origins.
      }
    }
  }

  if (scroll) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function updateNavActiveState() {
  document.querySelectorAll("[data-nav-view]").forEach((link) => {
    if (link.dataset.navView === state.view) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  if (state.view === "dashboard" && state.savedOnly) {
    els.savedNavLink.setAttribute("aria-current", "page");
  } else {
    els.savedNavLink.removeAttribute("aria-current");
  }

  const savedLabel = String(state.savedIds.length);
  els.savedCount.textContent = savedLabel;
  els.sideSavedCount.textContent = savedLabel;
}

/* ---------- Header & reading progress ---------- */
const EVENING_GREETING = "Good evening";
let lastKnownDateKey = toDateKey(new Date());
let dateTimerId = null;

function renderDateAndGreeting(now = new Date()) {
  const fullDate = now.toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric"
  });
  const pillDate = now.toLocaleDateString(undefined, {
    weekday: "long",
    month: "short",
    day: "numeric"
  });

  // Header date pill (visible on wide screens, updated on every view)
  els.dateText.textContent = fullDate;
  els.headerDate.title = `Today's date: ${fullDate}`;
  els.headerDate.setAttribute("aria-label", `Today's date: ${fullDate}`);

  // Dashboard hero eyebrow & prominent evening greeting
  els.heroDateText.textContent = pillDate;
  els.greeting.textContent = EVENING_GREETING;

  // Dashboard date card
  els.dashDateMonth.textContent = now.toLocaleDateString(undefined, { month: "long" });
  els.dashDateDay.textContent = String(now.getDate());
  els.dashDateWeekday.textContent = now.toLocaleDateString(undefined, { weekday: "long" });
  els.dashDateFull.textContent = fullDate;
  els.todayDateCard.setAttribute("aria-label", `Today's date: ${fullDate}`);

  els.copyrightText.textContent = `© ${now.getFullYear()} DailyBrief · Sample digest content`;

  return toDateKey(now);
}

function refreshDateTime() {
  const todayKey = renderDateAndGreeting(new Date());
  if (todayKey !== lastKnownDateKey) {
    lastKnownDateKey = todayKey;
    els.reflectionDate.max = todayKey;
    // Midnight rollover: refresh date-dependent labels without wiping an open form
    if (state.view !== "reflection") {
      els.reflectionDate.value = todayKey;
    }
    renderPriorities();
    renderWeeklySummary();
  }
}

function scheduleDateRefresh() {
  if (dateTimerId !== null) clearTimeout(dateTimerId);
  const now = new Date();
  const msIntoMinute = now.getSeconds() * 1000 + now.getMilliseconds();
  const delay = 60000 - msIntoMinute + 25;

  dateTimerId = setTimeout(() => {
    refreshDateTime();
    scheduleDateRefresh();
  }, delay);
}

function initDateAutoRefresh() {
  lastKnownDateKey = getTodayKey();
  refreshDateTime();
  scheduleDateRefresh();

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) refreshDateTime();
  });
  window.addEventListener("focus", refreshDateTime);
}

function renderHeader() {
  renderDateAndGreeting(new Date());
  const totalMinutes = STORIES.reduce((sum, s) => sum + s.minutes, 0);
  els.statStories.textContent = `${STORIES.length} stories`;
  els.statMinutes.textContent = `~${totalMinutes} min calm read`;
}

function renderProgress() {
  const readCount = state.readIds.length;
  const total = STORIES.length;
  const percent = Math.round((readCount / total) * 100);

  els.progressPercent.textContent = `${percent}%`;
  els.progressFill.style.width = `${percent}%`;
  els.progressBar.setAttribute("aria-valuenow", String(percent));
  els.progressNote.textContent = `${readCount} of ${total} stories read`;
  els.progressActionBtn.textContent = readCount === total ? "Reset reading progress" : "Mark all as read";
}

/* ---------- Story categories & filters ---------- */
function renderCategoryChips() {
  els.categoryTabs.innerHTML = "";

  CATEGORIES.forEach((category) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "story-filter-chip";
    chip.textContent = category;
    chip.setAttribute("aria-pressed", String(!state.savedOnly && state.category === category));
    chip.addEventListener("click", () => {
      state.category = category;
      state.savedOnly = false;
      renderCategoryChips();
      renderFeed();
      renderTopics();
      updateNavActiveState();
    });
    els.categoryTabs.appendChild(chip);
  });

  const savedChip = document.createElement("button");
  savedChip.type = "button";
  savedChip.className = "story-filter-chip saved-filter-chip";
  savedChip.textContent = `Saved (${state.savedIds.length})`;
  savedChip.setAttribute("aria-pressed", String(state.savedOnly));
  savedChip.addEventListener("click", () => {
    state.savedOnly = !state.savedOnly;
    renderCategoryChips();
    renderFeed();
    renderTopics();
    updateNavActiveState();
  });
  els.categoryTabs.appendChild(savedChip);
}

/* ---------- Story cards & feed ---------- */
function createBookmarkSvg() {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 4h12v17l-6-4-6 4V4Z"></path></svg>';
}

function createSaveButton(story) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "save-btn";
  btn.innerHTML = createBookmarkSvg();

  const isSaved = state.savedIds.includes(story.id);
  btn.setAttribute("aria-pressed", String(isSaved));
  btn.setAttribute("aria-label", isSaved ? `Remove "${story.title}" from saved` : `Save "${story.title}"`);
  btn.title = isSaved ? "Remove bookmark" : "Save story";

  btn.addEventListener("click", () => toggleSave(story.id));
  return btn;
}

function createCategoryBadge(category) {
  const badge = document.createElement("span");
  badge.className = "cat-badge";
  badge.dataset.cat = category;
  badge.textContent = category;
  return badge;
}

function getFilteredStories() {
  const query = state.search.trim().toLowerCase();
  return STORIES.filter((story) => {
    const matchesCategory = state.category === "All" || story.category === state.category;
    const matchesSaved = !state.savedOnly || state.savedIds.includes(story.id);
    const matchesSearch =
      !query ||
      story.title.toLowerCase().includes(query) ||
      story.summary.toLowerCase().includes(query) ||
      story.category.toLowerCase().includes(query) ||
      story.source.toLowerCase().includes(query);
    return matchesCategory && matchesSaved && matchesSearch;
  });
}

function createStoryCard(story) {
  const isRead = state.readIds.includes(story.id);
  const card = document.createElement("article");
  card.className = isRead ? "story-card is-read" : "story-card";

  const top = document.createElement("div");
  top.className = "story-card-top";
  top.append(createCategoryBadge(story.category), createSaveButton(story));

  const title = document.createElement("h3");
  title.className = "story-title";
  const titleBtn = document.createElement("button");
  titleBtn.type = "button";
  titleBtn.textContent = story.title;
  titleBtn.addEventListener("click", () => openStory(story.id));
  title.appendChild(titleBtn);

  const summary = document.createElement("p");
  summary.className = "story-summary";
  summary.textContent = story.summary;

  const meta = document.createElement("div");
  meta.className = "story-meta";

  const metaText = document.createElement("span");
  metaText.textContent = `${story.source} · ${story.minutes} min`;

  const status = document.createElement("span");
  status.className = "read-status";
  if (isRead) {
    const dot = document.createElement("span");
    dot.className = "read-dot";
    dot.setAttribute("aria-hidden", "true");
    status.append(dot, document.createTextNode("Read"));
  } else {
    status.textContent = "Unread";
  }

  meta.append(metaText, status);
  card.append(top, title, summary, meta);
  return card;
}

function renderFeatured(story) {
  els.featuredCard.innerHTML = "";

  const top = document.createElement("div");
  top.className = "featured-top";

  const badges = document.createElement("div");
  badges.className = "featured-badges";
  const tag = document.createElement("span");
  tag.className = "featured-tag";
  tag.textContent = "★ Top story";
  badges.append(tag, createCategoryBadge(story.category));

  top.append(badges, createSaveButton(story));

  const title = document.createElement("h3");
  title.className = "featured-title";
  const titleBtn = document.createElement("button");
  titleBtn.type = "button";
  titleBtn.textContent = story.title;
  titleBtn.addEventListener("click", () => openStory(story.id));
  title.appendChild(titleBtn);

  const summary = document.createElement("p");
  summary.className = "featured-summary";
  summary.textContent = story.summary;

  const footer = document.createElement("div");
  footer.className = "featured-footer";

  const meta = document.createElement("span");
  meta.className = "meta-row";
  meta.textContent = `${story.source} · ${story.minutes} min read`;

  const readBtn = document.createElement("button");
  readBtn.type = "button";
  readBtn.className = "btn btn-primary";
  readBtn.textContent = "Read full story →";
  readBtn.addEventListener("click", () => openStory(story.id));

  footer.append(meta, readBtn);
  els.featuredCard.append(top, title, summary, footer);
}

function renderFeed() {
  const query = state.search.trim();
  const filtered = getFilteredStories();
  const showFeatured = !state.savedOnly && state.category === "All" && !query;
  const gridStories = showFeatured ? filtered.slice(1) : filtered;

  if (state.savedOnly) {
    els.feedTitle.textContent = "Saved stories";
  } else if (query) {
    els.feedTitle.textContent = `Results for "${query}"`;
  } else if (state.category !== "All") {
    els.feedTitle.textContent = `${state.category} stories`;
  } else {
    els.feedTitle.textContent = "Latest stories";
  }

  const countLabel = `${filtered.length} ${filtered.length === 1 ? "story" : "stories"}`;
  els.resultsStatus.textContent = state.savedOnly ? `${countLabel} bookmarked` : `${countLabel} found`;

  els.clearFiltersBtn.hidden = state.category === "All" && !state.savedOnly && !query;

  els.featuredCard.hidden = !showFeatured;
  if (showFeatured) {
    renderFeatured(STORIES[0]);
  }

  els.storiesGrid.innerHTML = "";
  gridStories.forEach((story) => els.storiesGrid.appendChild(createStoryCard(story)));

  els.emptyState.hidden = filtered.length > 0;
  if (filtered.length === 0) {
    if (state.savedOnly && state.savedIds.length === 0) {
      els.emptyStateTitle.textContent = "No saved stories yet";
      els.emptyStateText.textContent = "Tap the bookmark icon on any story to keep it for later, or head back to all stories.";
      els.resetFiltersBtn.textContent = "Browse all stories";
    } else if (state.savedOnly) {
      els.emptyStateTitle.textContent = "No saved stories match these filters";
      els.emptyStateText.textContent = "Your bookmarks may be under another topic or search term. Show all stories to keep browsing.";
      els.resetFiltersBtn.textContent = "Show all stories";
    } else {
      els.emptyStateTitle.textContent = "No stories match";
      els.emptyStateText.textContent = "Try a different search term, switch topics, or clear your filters.";
      els.resetFiltersBtn.textContent = "Reset filters";
    }
  }
}

function renderSavedWidget() {
  els.savedList.innerHTML = "";
  els.savedEmpty.hidden = state.savedIds.length > 0;

  state.savedIds.forEach((id) => {
    const story = STORIES.find((s) => s.id === id);
    if (!story) return;

    const li = document.createElement("li");
    li.className = "saved-item";

    const openBtn = document.createElement("button");
    openBtn.type = "button";
    openBtn.className = "saved-open";

    const cat = document.createElement("span");
    cat.className = "saved-item-cat";
    cat.textContent = story.category;

    const title = document.createElement("span");
    title.className = "saved-item-title";
    title.textContent = story.title;

    openBtn.append(cat, title);
    openBtn.addEventListener("click", () => openStory(story.id));

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "saved-remove";
    removeBtn.textContent = "×";
    removeBtn.setAttribute("aria-label", `Remove "${story.title}" from saved`);
    removeBtn.title = "Remove";
    removeBtn.addEventListener("click", () => toggleSave(story.id));

    li.append(openBtn, removeBtn);
    els.savedList.appendChild(li);
  });
}

function renderTopics() {
  els.topicList.innerHTML = "";
  const maxCount = Math.max(...TOPIC_CATEGORIES.map((cat) => STORIES.filter((s) => s.category === cat).length));

  TOPIC_CATEGORIES.forEach((cat) => {
    const count = STORIES.filter((s) => s.category === cat).length;
    const li = document.createElement("li");

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "topic-item-btn" + (!state.savedOnly && state.category === cat ? " is-active" : "");
    btn.setAttribute("aria-pressed", String(!state.savedOnly && state.category === cat));

    const row = document.createElement("span");
    row.className = "topic-row";
    const name = document.createElement("span");
    name.textContent = cat;
    const num = document.createElement("span");
    num.className = "topic-count";
    num.textContent = `${count} ${count === 1 ? "story" : "stories"}`;
    row.append(name, num);

    const bar = document.createElement("span");
    bar.className = "topic-bar";
    bar.setAttribute("aria-hidden", "true");
    const fill = document.createElement("span");
    fill.className = "topic-bar-fill";
    fill.style.width = `${(count / maxCount) * 100}%`;
    bar.appendChild(fill);

    btn.append(row, bar);
    btn.addEventListener("click", () => {
      state.category = cat;
      state.savedOnly = false;
      renderCategoryChips();
      renderFeed();
      renderTopics();
      updateNavActiveState();
    });

    li.appendChild(btn);
    els.topicList.appendChild(li);
  });
}

/* ---------- Story actions ---------- */
function toggleSave(id) {
  if (state.savedIds.includes(id)) {
    state.savedIds = state.savedIds.filter((savedId) => savedId !== id);
  } else {
    state.savedIds.unshift(id);
  }
  saveStoredIds(SAVED_KEY, state.savedIds);
  refreshAll();
  if (state.activeStoryId === id && els.storyDialog.open) {
    updateDialogSaveButton();
  }
}

function markRead(id) {
  if (!state.readIds.includes(id)) {
    state.readIds.push(id);
    saveStoredIds(READ_KEY, state.readIds);
  }
}

function resetFilters() {
  state.category = "All";
  state.search = "";
  state.savedOnly = false;
  els.searchInput.value = "";
  refreshAll();
}

function refreshAll() {
  renderCategoryChips();
  renderFeed();
  renderSavedWidget();
  renderTopics();
  renderProgress();
  updateNavActiveState();
}

function updateDialogSaveButton() {
  const isSaved = state.savedIds.includes(state.activeStoryId);
  els.dialogSaveBtn.textContent = isSaved ? "Saved ✓ — remove bookmark" : "Save story";
}

function openStory(id) {
  const story = STORIES.find((item) => item.id === id);
  if (!story) return;

  state.activeStoryId = id;
  els.dialogCategory.className = "cat-badge";
  els.dialogCategory.dataset.cat = story.category;
  els.dialogCategory.textContent = story.category;
  els.dialogTitle.textContent = story.title;
  els.dialogMeta.textContent = `${story.source} · ${story.minutes} min read`;

  els.dialogBody.innerHTML = "";
  story.body.forEach((text) => {
    const p = document.createElement("p");
    p.textContent = text;
    els.dialogBody.appendChild(p);
  });

  markRead(id);
  renderFeed();
  renderProgress();
  updateDialogSaveButton();
  els.storyDialog.showModal();
}

/* ---------- Daily Reflection ---------- */
function renderMoodButtons() {
  els.moodGroup.innerHTML = "";
  MOODS.forEach((mood) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "mood-btn";
    btn.setAttribute("aria-pressed", String(state.reflectionMood === mood.id));

    const emoji = document.createElement("span");
    emoji.className = "mood-emoji";
    emoji.setAttribute("aria-hidden", "true");
    emoji.textContent = mood.emoji;

    const label = document.createElement("span");
    label.textContent = mood.label;

    btn.append(emoji, label);
    btn.addEventListener("click", () => {
      state.reflectionMood = state.reflectionMood === mood.id ? "" : mood.id;
      if (els.reflectionStatus.classList.contains("is-warning")) setReflectionStatus("");
      resetSaveButtonFlash();
      syncReflectionEditModeUI();
      renderMoodButtons();
    });
    els.moodGroup.appendChild(btn);
  });
}

const REFLECTION_FIELD_RULES = [
  {
    key: "wins",
    el: els.promptWins,
    errorEl: els.errorWins,
    question: "What went well today?",
    hint: "Please write what went well today — even one small moment counts."
  },
  {
    key: "challenges",
    el: els.promptChallenges,
    errorEl: els.errorChallenges,
    question: "What did not go well?",
    hint: "Please write what did not go well (or a simple 'Nothing major today')."
  },
  {
    key: "note",
    el: els.promptNote,
    errorEl: els.errorNote,
    question: "What can I improve tomorrow?",
    hint: "Please write one thing you'd like to improve tomorrow."
  }
];

let reflectionFormDate = "";

function setReflectionStatus(message, tone = "default") {
  els.reflectionStatus.textContent = message;
  els.reflectionStatus.classList.toggle("is-error", tone === "error");
  els.reflectionStatus.classList.toggle("is-warning", tone === "warning");
}

function setFieldInvalid(rule, invalid) {
  rule.el.classList.toggle("is-invalid", invalid);
  rule.el.setAttribute("aria-invalid", String(invalid));
  const card = rule.el.closest(".question-card");
  if (card) card.classList.toggle("has-error", invalid);
  if (rule.errorEl) {
    rule.errorEl.textContent = invalid ? rule.hint : "";
    rule.errorEl.hidden = !invalid;
  }
}

function clearReflectionValidation() {
  REFLECTION_FIELD_RULES.forEach((rule) => setFieldInvalid(rule, false));
}

function validateReflectionForm() {
  const missingRules = [];
  REFLECTION_FIELD_RULES.forEach((rule) => {
    const invalid = rule.el.value.trim() === "";
    setFieldInvalid(rule, invalid);
    if (invalid) missingRules.push(rule);
  });

  if (missingRules.length > 0) {
    let message;
    if (missingRules.length === REFLECTION_FIELD_RULES.length) {
      message = "Please answer all three required questions before saving your reflection.";
    } else {
      const names = missingRules.map((r) => `"${r.question}"`);
      const list = names.length === 2 ? `${names[0]} and ${names[1]}` : names[0];
      message = `Please fill in ${list} before saving — all three answers are required.`;
    }
    setReflectionStatus(message, "error");
    missingRules[0].el.focus({ preventScroll: true });
    return false;
  }

  return true;
}

let saveButtonResetTimer = null;

function resetSaveButtonFlash() {
  if (saveButtonResetTimer !== null) {
    clearTimeout(saveButtonResetTimer);
    saveButtonResetTimer = null;
  }
  els.saveReflectionBtn.classList.remove("is-saved");
}

function getReflectionFormValues() {
  return {
    wins: els.promptWins.value.trim(),
    challenges: els.promptChallenges.value.trim(),
    note: els.promptNote.value.trim(),
    mood: state.reflectionMood || ""
  };
}

function isReflectionFormDirty() {
  const values = getReflectionFormValues();
  const date = els.reflectionDate.value;
  const saved = date ? state.reflections[date] : null;

  if (!saved) {
    return Boolean(values.wins || values.challenges || values.note || values.mood);
  }

  return (
    (saved.wins || "").trim() !== values.wins ||
    (saved.challenges || "").trim() !== values.challenges ||
    (saved.note || "").trim() !== values.note ||
    (saved.mood || "") !== values.mood
  );
}

function syncReflectionEditModeUI() {
  const date = els.reflectionDate.value;
  const saved = date ? state.reflections[date] || null : null;
  const dirty = isReflectionFormDirty();

  els.reflectionEditBanner.hidden = !saved;
  if (saved) {
    const dateLabel = formatFullReflectionDate(saved.date);
    els.reflectionEditBanner.classList.toggle("is-dirty", dirty);
    els.reflectionUnsavedPill.hidden = !dirty;
    els.reflectionEditText.textContent = dirty
      ? `You have unsaved changes to the reflection for ${dateLabel}. Press Update reflection to save them.`
      : `Editing the saved reflection for ${dateLabel}. Changes you make will update this entry.`;
  }

  if (saveButtonResetTimer === null) {
    els.saveReflectionBtn.textContent = saved ? "Update reflection" : "Save reflection";
    els.saveReflectionBtn.classList.remove("is-saved");
  }
}

function handleReflectionFieldInput(rule) {
  if (rule.el.value.trim() !== "") {
    setFieldInvalid(rule, false);
  }

  if (els.reflectionStatus.classList.contains("is-error")) {
    const stillInvalid = REFLECTION_FIELD_RULES.some((r) => r.el.classList.contains("is-invalid"));
    if (!stillInvalid) setReflectionStatus("");
  } else if (els.reflectionStatus.classList.contains("is-warning")) {
    setReflectionStatus("");
  }

  resetSaveButtonFlash();
  syncReflectionEditModeUI();
}

function loadReflectionForDate(dateKey) {
  const key = isValidDateKey(dateKey) ? dateKey : getTodayKey();
  reflectionFormDate = key;
  els.reflectionDate.value = key;
  const entry = state.reflections[key] || null;
  state.reflectionMood = entry && entry.mood ? entry.mood : "";
  els.promptWins.value = entry && entry.wins ? entry.wins : "";
  els.promptChallenges.value = entry && entry.challenges ? entry.challenges : "";
  els.promptNote.value = entry && entry.note ? entry.note : "";
  clearReflectionValidation();
  resetSaveButtonFlash();
  renderMoodButtons();
  syncReflectionEditModeUI();

  if (entry) {
    setReflectionStatus(
      `Loaded saved reflection for ${formatDisplayDate(key, { month: "short", day: "numeric" })} — edit any answer below and press Update reflection.`
    );
  } else {
    setReflectionStatus("");
  }
}

function openReflectionForEditing(dateKey) {
  loadReflectionForDate(dateKey);
  switchView("reflection");
}

function cancelReflectionEdit() {
  const todayKey = getTodayKey();
  const date = els.reflectionDate.value || reflectionFormDate || todayKey;
  const saved = state.reflections[date];

  if (saved && isReflectionFormDirty()) {
    loadReflectionForDate(date);
    setReflectionStatus(
      `Unsaved changes discarded — restored saved answers for ${formatDisplayDate(date, { month: "short", day: "numeric" })}.`
    );
  } else if (date !== todayKey) {
    loadReflectionForDate(todayKey);
  } else {
    loadReflectionForDate(date);
  }
}

function saveReflection() {
  const todayKey = getTodayKey();
  els.reflectionDate.max = todayKey;
  const date = els.reflectionDate.value;

  // 1. Date validation (never silently fall back to overwriting today's entry)
  if (!isValidDateKey(date) || date > todayKey) {
    setReflectionStatus("Please choose a valid reflection date (today or earlier) before saving.", "error");
    els.reflectionDate.focus({ preventScroll: true });
    return false;
  }

  // 2. Required-field validation
  if (!validateReflectionForm()) return false;

  const { wins, challenges, note } = getReflectionFormValues();
  const mood = state.reflectionMood || "";
  const dateLabel = formatFullReflectionDate(date);

  // 3. Duplicate-submission guard (unless the existing entry was edited)
  const existing = state.reflections[date] || null;
  if (existing) {
    const unchanged =
      (existing.wins || "").trim() === wins &&
      (existing.challenges || "").trim() === challenges &&
      (existing.note || "").trim() === note &&
      (existing.mood || "") === mood;

    if (unchanged) {
      setReflectionStatus(
        `Not saved again — a reflection for ${dateLabel} already exists. Edit an answer above and press Update reflection to change it.`,
        "warning"
      );
      syncReflectionEditModeUI();
      return false;
    }
  }

  const nowIso = new Date().toISOString();
  const entry = normalizeReflectionEntry(
    {
      date,
      mood,
      wins,
      challenges,
      note,
      createdAt: existing && existing.createdAt ? existing.createdAt : nowIso,
      savedAt: nowIso,
      updatedAt: nowIso
    },
    date
  );

  const nextReflections = { ...state.reflections, [date]: entry };
  if (!saveJson(REFLECTIONS_KEY, nextReflections)) {
    setReflectionStatus("Couldn't save — browser localStorage is unavailable or full.", "error");
    return false;
  }
  state.reflections = nextReflections;
  state.pendingDeleteDate = "";
  hideDiaryNotice();
  renderPriorities();

  reflectionFormDate = date;
  els.reflectionDate.value = date;
  setReflectionStatus(
    existing
      ? `Updated reflection for ${dateLabel} ✓ Changes saved to localStorage.`
      : `Saved for ${dateLabel} ✓ (in localStorage)`
  );

  resetSaveButtonFlash();
  syncReflectionEditModeUI();
  els.saveReflectionBtn.textContent = existing ? "Updated ✓" : "Saved ✓";
  els.saveReflectionBtn.classList.add("is-saved");
  saveButtonResetTimer = setTimeout(() => {
    saveButtonResetTimer = null;
    syncReflectionEditModeUI();
  }, 1800);

  renderDiary();
  renderWeeklySummary();
  renderDashboardOverview();
  return true;
}

/* ---------- Five-minute reflection timer ---------- */
const REFLECTION_TIMER_MS = 5 * 60 * 1000;
const TIMER_RING_RADIUS = 52;
const TIMER_RING_CIRCUMFERENCE = 2 * Math.PI * TIMER_RING_RADIUS;
const BASE_DOCUMENT_TITLE = document.title;

let timerRemainingMs = REFLECTION_TIMER_MS;
let timerRunning = false;
let timerEndTime = 0;
let timerIntervalId = null;
let timerLastTitle = "";

function formatTimerClock(ms) {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function formatTimerAriaLabel(ms) {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  const parts = [];
  if (mins > 0) parts.push(`${mins} minute${mins === 1 ? "" : "s"}`);
  if (secs > 0) parts.push(`${secs} second${secs === 1 ? "" : "s"}`);
  return `${parts.length ? parts.join(" ") : "0 seconds"} remaining`;
}

function updateTimerTabTitle() {
  const clock = formatTimerClock(timerRemainingMs);
  const nextTitle = timerRunning ? `${clock} · DailyBrief` : BASE_DOCUMENT_TITLE;
  if (nextTitle !== timerLastTitle) {
    document.title = nextTitle;
    timerLastTitle = nextTitle;
  }
}

function renderReflectionTimer() {
  const remaining = timerRunning ? Math.max(0, timerEndTime - Date.now()) : timerRemainingMs;
  const clockText = formatTimerClock(remaining);

  if (els.timerDisplay.textContent !== clockText) {
    els.timerDisplay.textContent = clockText;
  }
  els.timerDisplay.setAttribute("aria-label", formatTimerAriaLabel(remaining));

  const progress = Math.min(1, Math.max(0, 1 - remaining / REFLECTION_TIMER_MS));
  els.timerRingProgress.style.strokeDasharray = String(TIMER_RING_CIRCUMFERENCE);
  els.timerRingProgress.style.strokeDashoffset = String(TIMER_RING_CIRCUMFERENCE * (1 - progress));

  els.timerStartBtn.disabled = timerRunning || remaining <= 0;
  els.timerPauseBtn.disabled = !timerRunning;
  els.timerResetBtn.disabled = false;

  els.reflectionTimerCard.classList.toggle("is-running", timerRunning);
  els.reflectionTimerCard.classList.toggle("is-complete", !timerRunning && remaining <= 0);
}

function stopTimerInterval() {
  if (timerIntervalId !== null) {
    clearInterval(timerIntervalId);
    timerIntervalId = null;
  }
}

function tickReflectionTimer() {
  if (!timerRunning) return;
  timerRemainingMs = Math.max(0, timerEndTime - Date.now());
  if (timerRemainingMs <= 0) {
    completeReflectionTimer();
    return;
  }
  renderReflectionTimer();
  updateTimerTabTitle();
}

function startReflectionTimer() {
  if (timerRunning) return;
  if (timerRemainingMs <= 0) timerRemainingMs = REFLECTION_TIMER_MS;

  const startingFresh = timerRemainingMs >= REFLECTION_TIMER_MS;
  timerRunning = true;
  timerEndTime = Date.now() + timerRemainingMs;

  stopTimerInterval();
  timerIntervalId = setInterval(tickReflectionTimer, 200);

  els.timerStatus.textContent = startingFresh
    ? "Timer running — settle into five quiet minutes."
    : "Timer resumed — keep reflecting.";
  renderReflectionTimer();
  updateTimerTabTitle();
}

function pauseReflectionTimer() {
  if (!timerRunning) return;
  timerRemainingMs = Math.max(0, timerEndTime - Date.now());
  timerRunning = false;
  stopTimerInterval();

  if (timerRemainingMs <= 0) {
    completeReflectionTimer();
    return;
  }

  els.timerStatus.textContent = "Timer paused — press Start whenever you're ready to continue.";
  renderReflectionTimer();
  updateTimerTabTitle();
}

function resetReflectionTimer() {
  timerRunning = false;
  stopTimerInterval();
  timerRemainingMs = REFLECTION_TIMER_MS;

  els.timerStatus.textContent = "Timer reset to 5 minutes — ready when you are.";
  renderReflectionTimer();
  updateTimerTabTitle();
}

function playTimerChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [523.25, 659.25, 783.99];
    notes.forEach((freq, index) => {
      const startAt = ctx.currentTime + index * 0.32;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, startAt);
      gain.gain.exponentialRampToValueAtTime(0.06, startAt + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 1.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(startAt);
      osc.stop(startAt + 1.25);
    });
    setTimeout(() => {
      ctx.close().catch(() => {});
    }, 2200);
  } catch {
    // Audio is optional — ignore environments without an audio device.
  }
}

function completeReflectionTimer() {
  timerRunning = false;
  stopTimerInterval();
  timerRemainingMs = 0;

  els.timerStatus.textContent = "Time's up — take one slow breath. You made space for yourself tonight ✨";
  renderReflectionTimer();
  updateTimerTabTitle();
  playTimerChime();
}

function initReflectionTimer() {
  els.timerRingProgress.style.strokeDasharray = String(TIMER_RING_CIRCUMFERENCE);
  els.timerRingProgress.style.strokeDashoffset = String(TIMER_RING_CIRCUMFERENCE);

  els.timerStartBtn.addEventListener("click", startReflectionTimer);
  els.timerPauseBtn.addEventListener("click", pauseReflectionTimer);
  els.timerResetBtn.addEventListener("click", resetReflectionTimer);

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && timerRunning) tickReflectionTimer();
  });
  window.addEventListener("focus", () => {
    if (timerRunning) tickReflectionTimer();
  });

  renderReflectionTimer();
  updateTimerTabTitle();
}

/* ---------- My Diary ---------- */
function getSortedReflections() {
  return Object.values(state.reflections)
    .filter((entry) => entry && entry.date)
    .sort((a, b) => b.date.localeCompare(a.date));
}

function getEntrySnippet(entry, maxLength = 150) {
  const firstText = entry.wins || entry.challenges || entry.note || "";
  if (firstText.length <= maxLength) return firstText;
  return firstText.slice(0, maxLength).trim() + "…";
}

function getRelativeDayLabel(dateKey) {
  const todayKey = getTodayKey();
  if (dateKey === todayKey) return "Today";
  const yesterday = parseDateKey(todayKey);
  yesterday.setDate(yesterday.getDate() - 1);
  if (dateKey === toDateKey(yesterday)) return "Yesterday";
  return "";
}

function formatSavedTime(iso) {
  if (!iso || typeof iso !== "string") return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
}

let diaryNoticeTimer = null;

function hideDiaryNotice() {
  if (diaryNoticeTimer) {
    clearTimeout(diaryNoticeTimer);
    diaryNoticeTimer = null;
  }
  if (els.diaryNotice) {
    els.diaryNotice.hidden = true;
    els.diaryNotice.textContent = "";
  }
}

function showDiaryNotice(message, deletedDate = "") {
  if (!els.diaryNotice) return;
  hideDiaryNotice();
  els.diaryNotice.textContent = message;
  if (deletedDate) els.diaryNotice.dataset.deletedDate = deletedDate;
  else delete els.diaryNotice.dataset.deletedDate;
  els.diaryNotice.hidden = false;
  diaryNoticeTimer = setTimeout(hideDiaryNotice, 7000);
}

function focusDiaryDeleteButton(dateKey) {
  const card = els.diaryList.querySelector(`.diary-card[data-entry-date="${dateKey}"]`);
  const btn = card ? card.querySelector(".diary-delete-btn") : null;
  if (btn) btn.focus({ preventScroll: true });
}

function cancelPendingDiaryDelete({ restoreFocus = true } = {}) {
  const dateKey = state.pendingDeleteDate;
  state.pendingDeleteDate = "";
  renderDiary();
  if (restoreFocus && dateKey) focusDiaryDeleteButton(dateKey);
}

function deleteReflectionEntry(dateKey) {
  if (!isValidDateKey(dateKey)) return false;

  // Build from persisted storage so localStorage and memory update atomically and no other entry is lost.
  const nextReflections = { ...loadStoredReflections() };
  delete nextReflections[dateKey];
  if (!saveJson(REFLECTIONS_KEY, nextReflections)) return false;

  state.reflections = nextReflections;
  state.pendingDeleteDate = "";
  state.expandedDiary.delete(dateKey);
  renderDiary();
  renderWeeklySummary();
  renderPriorities();
  if (els.reflectionDate.value === dateKey) {
    loadReflectionForDate(dateKey);
    setReflectionStatus(
      `The saved reflection for ${formatFullReflectionDate(dateKey)} was deleted. You can write a new one here.`,
      "default"
    );
  }
  return true;
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function getDiaryQueryTokens(query) {
  return query
    .toLowerCase()
    .split(/\s+/)
    .map((token) => token.replace(/^[.,;:!?"'()[\]]+|[.,;:!?"'()[\]]+$/g, ""))
    .filter(Boolean);
}

function getEntrySearchHaystack(entry) {
  const [year, month, day] = entry.date.split("-").map(Number);
  const pad = (n) => String(n).padStart(2, "0");
  const dateObj = parseDateKey(entry.date);
  const monthShort = dateObj.toLocaleDateString("en-US", { month: "short" });
  const monthLong = dateObj.toLocaleDateString("en-US", { month: "long" });
  const mood = findMood(entry.mood);

  const dateVariants = [
    entry.date,
    `${year}/${pad(month)}/${pad(day)}`,
    `${month}/${day}/${year}`,
    `${month}/${day}`,
    `${day}/${month}/${year}`,
    `${day}/${month}`,
    `${month}-${day}-${year}`,
    `${day}-${month}-${year}`,
    `${month}-${day}`,
    `${day}-${month}`,
    `${year}${pad(month)}${pad(day)}`,
    `${monthShort} ${day}`,
    `${monthLong} ${day}`,
    `${day} ${monthShort}`,
    `${day} ${monthLong}`,
    `${monthShort} ${day} ${year}`,
    `${monthLong} ${day} ${year}`,
    `${day} ${monthShort} ${year}`,
    formatDisplayDate(entry.date),
    formatFullReflectionDate(entry.date),
    getRelativeDayLabel(entry.date)
  ];

  return [
    ...dateVariants,
    mood ? mood.label : "",
    entry.wins,
    entry.challenges,
    entry.note
  ]
    .filter(Boolean)
    .join(" \n ")
    .toLowerCase();
}

function getDiaryWeekStartKey() {
  const start = parseDateKey(getTodayKey());
  start.setDate(start.getDate() - 6);
  return toDateKey(start);
}

function entryMatchesQuickFilter(entry, filter) {
  if (!filter) return true;
  const todayKey = getTodayKey();
  if (filter === "today") return entry.date === todayKey;
  if (filter === "yesterday") {
    const y = parseDateKey(todayKey);
    y.setDate(y.getDate() - 1);
    return entry.date === toDateKey(y);
  }
  if (filter === "week") {
    return entry.date >= getDiaryWeekStartKey() && entry.date <= todayKey;
  }
  return true;
}

function getDiaryQuickFilterLabel(filter) {
  if (filter === "today") return "Today";
  if (filter === "yesterday") return "Yesterday";
  if (filter === "week") return "Last 7 days";
  return "";
}

function appendTextWithHighlights(el, text, tokens) {
  const usable = tokens
    .filter((t) => t.length >= 2 && /[\p{L}\p{N}]/u.test(t))
    .sort((a, b) => b.length - a.length);

  if (!usable.length) {
    el.textContent = text;
    return;
  }

  const pattern = new RegExp("(" + usable.map(escapeRegExp).join("|") + ")", "gi");
  const parts = text.split(pattern);
  parts.forEach((part, index) => {
    if (!part) return;
    if (index % 2 === 1) {
      const mark = document.createElement("mark");
      mark.className = "diary-hit";
      mark.textContent = part;
      el.appendChild(mark);
    } else {
      el.appendChild(document.createTextNode(part));
    }
  });
}

function clearDiarySearch() {
  els.diarySearch.value = "";
  state.diaryQuickFilter = "";
  renderDiary();
}

function renderDiary() {
  // Always read straight from localStorage so My Diary shows every saved reflection.
  state.reflections = loadStoredReflections();
  const allEntries = getSortedReflections();
  els.diaryCount.textContent = `${allEntries.length} ${allEntries.length === 1 ? "entry" : "entries"} saved`;
  els.diaryWriteBtn.textContent = state.reflections[getTodayKey()] ? "Edit today's reflection" : "Write today's reflection";
  if (els.welcomeDiaryCount) {
    els.welcomeDiaryCount.hidden = allEntries.length === 0;
    els.welcomeDiaryCount.textContent = `${allEntries.length} saved`;
  }
  els.diaryList.innerHTML = "";

  if (els.diarySearchClear) {
    els.diarySearchClear.hidden = els.diarySearch.value.length === 0;
  }
  document.querySelectorAll("[data-diary-filter]").forEach((chip) => {
    const active = (chip.dataset.diaryFilter || "") === state.diaryQuickFilter;
    chip.setAttribute("aria-pressed", String(active));
    chip.classList.toggle("is-active", active);
  });

  els.diaryEmpty.hidden = allEntries.length > 0;
  if (!allEntries.length) {
    els.diaryFilterStatus.hidden = true;
    if (els.diaryFilterText) els.diaryFilterText.textContent = "";
    return;
  }

  const rawQuery = els.diarySearch.value.trim();
  const tokens = getDiaryQueryTokens(rawQuery);
  const quickFilter = state.diaryQuickFilter;
  const hasFilter = Boolean(rawQuery || quickFilter);

  const filtered = allEntries.filter((entry) => {
    if (!entryMatchesQuickFilter(entry, quickFilter)) return false;
    if (!tokens.length) return true;
    const haystack = getEntrySearchHaystack(entry);
    return tokens.every((token) => haystack.includes(token));
  });

  els.diaryFilterStatus.hidden = !hasFilter;
  if (hasFilter && els.diaryFilterText) {
    const parts = [];
    const quickLabel = getDiaryQuickFilterLabel(quickFilter);
    if (quickLabel) parts.push(quickLabel);
    if (rawQuery) parts.push(`"${rawQuery}"`);
    els.diaryFilterText.textContent =
      `Showing ${filtered.length} of ${allEntries.length} saved ${allEntries.length === 1 ? "reflection" : "reflections"}` +
      (parts.length ? ` matching ${parts.join(" and ")}` : "") + ".";
  }

  if (!filtered.length) {
    const box = document.createElement("div");
    box.className = "diary-no-results";
    const msg = document.createElement("p");
    msg.className = "diary-no-results-text";
    msg.textContent = rawQuery
      ? `No saved reflections match "${rawQuery}"${quickFilter ? ` in ${getDiaryQuickFilterLabel(quickFilter)}` : ""}.`
      : `No saved reflections fall in ${getDiaryQuickFilterLabel(quickFilter)}.`;
    const hint = document.createElement("p");
    hint.className = "diary-no-results-hint";
    hint.textContent = "Try a different keyword or another date format (for example 2026-12-28, 12/28/2026, or Dec 28).";
    const clearBtn = document.createElement("button");
    clearBtn.type = "button";
    clearBtn.className = "btn btn-primary btn-sm diary-clear-search-btn";
    clearBtn.textContent = "Clear search";
    clearBtn.addEventListener("click", () => {
      clearDiarySearch();
      els.diarySearch.focus();
    });
    box.append(msg, hint, clearBtn);
    els.diaryList.appendChild(box);
    return;
  }

  filtered.forEach((entry) => {
    const card = document.createElement("article");
    card.className = "view-card diary-card";
    card.dataset.entryDate = entry.date;
    card.setAttribute("aria-labelledby", `diary-date-${entry.date}`);

    // Date header
    const top = document.createElement("div");
    top.className = "diary-card-top";

    const dateWrap = document.createElement("div");
    dateWrap.className = "diary-date-wrap";

    const dateEl = document.createElement("h3");
    dateEl.className = "diary-date";
    dateEl.id = `diary-date-${entry.date}`;
    const timeEl = document.createElement("time");
    timeEl.dateTime = entry.date;
    timeEl.textContent = formatFullReflectionDate(entry.date);
    dateEl.appendChild(timeEl);

    const dateSub = document.createElement("p");
    dateSub.className = "diary-date-sub";
    const isoSpan = document.createElement("span");
    isoSpan.textContent = entry.date;
    dateSub.appendChild(isoSpan);
    const relativeLabel = getRelativeDayLabel(entry.date);
    if (relativeLabel) {
      const relSpan = document.createElement("span");
      relSpan.textContent = `· ${relativeLabel}`;
      dateSub.appendChild(relSpan);
    }

    dateWrap.append(dateEl, dateSub);

    const badges = document.createElement("div");
    badges.className = "diary-badges";
    const mood = findMood(entry.mood);
    if (mood) {
      const moodBadge = document.createElement("span");
      moodBadge.className = "mood-badge";
      moodBadge.textContent = `${mood.emoji} ${mood.label}`;
      badges.appendChild(moodBadge);
    }
    if (entry.date === getTodayKey()) {
      const todayBadge = document.createElement("span");
      todayBadge.className = "diary-today-badge";
      todayBadge.textContent = "Today";
      badges.appendChild(todayBadge);
    }
    if (entry.createdAt && entry.savedAt && entry.createdAt !== entry.savedAt) {
      const editedBadge = document.createElement("span");
      editedBadge.className = "diary-edited-badge";
      editedBadge.textContent = "Edited";
      const time = formatSavedTime(entry.savedAt);
      if (time) editedBadge.title = `Last updated at ${time}`;
      badges.appendChild(editedBadge);
    }

    top.append(dateWrap, badges);

    // All three answers, shown in full
    const body = document.createElement("div");
    body.className = "diary-body";
    [
      ["What went well today?", entry.wins],
      ["What did not go well?", entry.challenges],
      ["What can I improve tomorrow?", entry.note]
    ].forEach(([label, text]) => {
      const block = document.createElement("div");
      block.className = "diary-section";
      const h4 = document.createElement("h4");
      h4.textContent = label;
      const p = document.createElement("p");
      const trimmed = typeof text === "string" ? text.trim() : "";
      if (trimmed) {
        appendTextWithHighlights(p, trimmed, rawQuery ? tokens : []);
      } else {
        p.className = "diary-answer-empty";
        p.textContent = "No answer recorded for this question.";
      }
      block.append(h4, p);
      body.appendChild(block);
    });

    // Actions footer
    const actions = document.createElement("div");
    actions.className = "diary-actions";

    const savedMeta = document.createElement("p");
    savedMeta.className = "diary-saved-meta";
    const savedTime = formatSavedTime(entry.savedAt);
    savedMeta.textContent = savedTime ? `Saved at ${savedTime}` : "Saved in your browser";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "btn btn-subtle btn-xs diary-edit-btn";
    editBtn.textContent = "Edit";
    editBtn.setAttribute("aria-label", `Edit reflection from ${formatFullReflectionDate(entry.date)}`);
    editBtn.addEventListener("click", () => {
      openReflectionForEditing(entry.date);
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn btn-subtle btn-xs danger-btn diary-delete-btn";
    deleteBtn.textContent = "Delete";
    deleteBtn.setAttribute("aria-label", `Delete reflection from ${formatFullReflectionDate(entry.date)}`);
    deleteBtn.addEventListener("click", () => {
      state.pendingDeleteDate = entry.date;
      hideDiaryNotice();
      renderDiary();
      const cardEl = els.diaryList.querySelector(`.diary-card[data-entry-date="${entry.date}"]`);
      const confirmBtnEl = cardEl ? cardEl.querySelector(".diary-confirm-delete-btn") : null;
      if (confirmBtnEl) confirmBtnEl.focus({ preventScroll: true });
    });

    if (state.pendingDeleteDate === entry.date) {
      // Confirmation message shown on the card before anything is removed from localStorage.
      const confirmBox = document.createElement("div");
      confirmBox.className = "diary-delete-confirm";
      confirmBox.setAttribute("role", "alertdialog");
      confirmBox.setAttribute("aria-modal", "false");
      confirmBox.dataset.confirmDate = entry.date;
      const titleId = `diary-confirm-title-${entry.date}`;
      const descId = `diary-confirm-desc-${entry.date}`;
      confirmBox.setAttribute("aria-labelledby", titleId);
      confirmBox.setAttribute("aria-describedby", descId);

      const textWrap = document.createElement("div");
      textWrap.className = "diary-confirm-text";

      const title = document.createElement("h4");
      title.className = "diary-confirm-title";
      title.id = titleId;
      title.textContent = "Delete this diary entry?";

      const confirmNote = document.createElement("p");
      confirmNote.className = "diary-confirm-note";
      confirmNote.id = descId;
      confirmNote.textContent =
        `Are you sure you want to delete your reflection for ${formatFullReflectionDate(entry.date)} (${entry.date})? ` +
        "This cannot be undone — it will be permanently removed from My Diary and localStorage.";

      textWrap.append(title, confirmNote);

      const btnRow = document.createElement("div");
      btnRow.className = "diary-confirm-actions";

      const confirmBtn = document.createElement("button");
      confirmBtn.type = "button";
      confirmBtn.className = "btn diary-confirm-btn btn-xs diary-confirm-delete-btn";
      confirmBtn.textContent = "Yes, delete";
      confirmBtn.addEventListener("click", () => {
        const deletedDate = entry.date;
        const deletedLabel = formatFullReflectionDate(deletedDate);
        const ok = deleteReflectionEntry(deletedDate);
        if (ok) {
          showDiaryNotice(`Deleted reflection for ${deletedLabel} — your diary and localStorage have been updated.`, deletedDate);
        } else {
          showDiaryNotice("Couldn't delete — browser localStorage is unavailable, so nothing was removed.", "");
        }
      });

      const cancelBtn = document.createElement("button");
      cancelBtn.type = "button";
      cancelBtn.className = "btn btn-subtle btn-xs diary-cancel-delete-btn";
      cancelBtn.textContent = "Cancel";
      cancelBtn.addEventListener("click", () => cancelPendingDiaryDelete({ restoreFocus: true }));

      btnRow.append(confirmBtn, cancelBtn);
      confirmBox.append(textWrap, btnRow);
      confirmBox.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          event.stopPropagation();
          cancelPendingDiaryDelete({ restoreFocus: true });
        }
      });

      card.append(top, body, confirmBox);
    } else {
      actions.append(savedMeta, editBtn, deleteBtn);
      card.append(top, body, actions);
    }
    els.diaryList.appendChild(card);
  });
}

function openDiaryEntry(dateKey) {
  els.diarySearch.value = "";
  state.diaryQuickFilter = "";
  state.pendingDeleteDate = "";
  hideDiaryNotice();
  renderPriorities();
  switchView("diary", { scroll: false });
  const card = els.diaryList.querySelector(`.diary-card[data-entry-date="${dateKey}"]`);
  if (card) {
    card.classList.add("is-highlighted");
    card.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => card.classList.remove("is-highlighted"), 2600);
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

/* ---------- Weekly Summary ---------- */
const WEEKLY_STOP_WORDS = new Set([
  "the", "and", "for", "that", "this", "with", "from", "have", "has", "had",
  "was", "were", "are", "been", "being", "not", "but", "you", "your", "our",
  "they", "their", "them", "she", "her", "his", "him", "its", "who", "what",
  "when", "where", "why", "how", "which", "while", "about", "into", "over",
  "under", "after", "before", "between", "through", "during", "without", "again",
  "also", "just", "very", "more", "most", "much", "many", "some", "any", "all",
  "each", "few", "lot", "lots", "bit", "too", "quite", "really", "still", "even",
  "only", "than", "then", "now", "here", "there", "out", "off", "down", "back",
  "today", "yesterday", "tomorrow", "day", "days", "week", "night", "morning",
  "evening", "time", "times", "thing", "things", "something", "nothing", "everything",
  "anything", "went", "well", "good", "great", "nice", "better", "best", "bad",
  "didn", "didnt", "don", "dont", "wasn", "wasnt", "isn", "isnt", "can", "cant",
  "could", "couldn", "would", "wouldn", "should", "shouldn", "will", "won",
  "get", "got", "getting", "make", "made", "making", "felt", "feel", "feeling",
  "keep", "kept", "try", "tried", "trying", "need", "needed", "able", "unable",
  "take", "took", "done", "doing", "did", "does", "may", "might", "must",
  "because", "though", "although", "since", "until", "like", "hard", "easy",
  "little", "small", "big", "long", "short", "enough", "same", "other", "another",
  "one", "two", "three", "first", "second", "last", "next", "new", "own", "way",
  "around", "across", "along", "toward", "towards", "myself", "yourself", "every"
]);

function getLast7DateKeys(offsetWeeks = 0) {
  const keys = [];
  const today = new Date();
  const endOffset = offsetWeeks * 7;
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    d.setDate(d.getDate() - endOffset - i);
    keys.push(toDateKey(d));
  }
  return keys;
}

function isCompletedReflection(entry) {
  if (!entry || typeof entry !== "object") return false;
  return Boolean(
    entry.wins && entry.wins.trim() &&
    entry.challenges && entry.challenges.trim() &&
    entry.note && entry.note.trim()
  );
}

function tokenizeInsightText(text) {
  const cleaned = String(text || "")
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9\s-]/g, " ");
  return cleaned
    .split(/\s+/)
    .map((word) => word.replace(/^-+|-+$/g, ""))
    .filter((word) => word.length >= 3 && !WEEKLY_STOP_WORDS.has(word) && !/^\d+$/.test(word));
}

function normalizeThemeToken(word) {
  if (word.length > 5 && word.endsWith("ies")) return `${word.slice(0, -3)}y`;
  if (word.length > 4 && word.endsWith("es") && /(sh|ch|x|z|s)es$/.test(word)) return word.slice(0, -2);
  if (word.length > 4 && word.endsWith("s") && !word.endsWith("ss")) return word.slice(0, -1);
  return word;
}

function extractRecurringThemes(entries, fieldName, maxThemes = 6) {
  const tokenMap = new Map();
  const phraseMap = new Map();

  entries.forEach((entry) => {
    const rawText = String(entry[fieldName] || "").trim();
    if (!rawText) return;
    const rawTokens = tokenizeInsightText(rawText);
    const seenTokens = new Set();
    const seenPhrases = new Set();

    rawTokens.forEach((token) => {
      const key = normalizeThemeToken(token);
      if (key.length < 3 || WEEKLY_STOP_WORDS.has(key)) return;
      if (!seenTokens.has(key)) {
        seenTokens.add(key);
        const existing = tokenMap.get(key) || { key, label: token, count: 0, forms: new Map(), dates: [] };
        existing.count += 1;
        existing.dates.push(entry.date);
        existing.forms.set(token, (existing.forms.get(token) || 0) + 1);
        tokenMap.set(key, existing);
      }
    });

    for (let i = 0; i < rawTokens.length - 1; i++) {
      const a = normalizeThemeToken(rawTokens[i]);
      const b = normalizeThemeToken(rawTokens[i + 1]);
      if (a.length < 3 || b.length < 3 || a === b) continue;
      const phraseKey = `${a} ${b}`;
      if (!seenPhrases.has(phraseKey)) {
        seenPhrases.add(phraseKey);
        const phraseLabel = `${rawTokens[i]} ${rawTokens[i + 1]}`;
        const existing = phraseMap.get(phraseKey) || { key: phraseKey, label: phraseLabel, parts: [a, b], count: 0, dates: [] };
        existing.count += 1;
        existing.dates.push(entry.date);
        phraseMap.set(phraseKey, existing);
      }
    }
  });

  const recurringPhrases = Array.from(phraseMap.values())
    .filter((item) => item.count >= 2)
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));

  const coveredTokens = new Set();
  const selected = [];

  for (const phrase of recurringPhrases) {
    if (selected.length >= maxThemes) break;
    selected.push({ label: phrase.label, count: phrase.count, dates: phrase.dates });
    phrase.parts.forEach((p) => coveredTokens.add(p));
  }

  const recurringTokens = Array.from(tokenMap.values())
    .filter((item) => item.count >= 2 && !coveredTokens.has(item.key))
    .map((item) => {
      let bestForm = item.label;
      let bestCount = -1;
      item.forms.forEach((formCount, form) => {
        if (formCount > bestCount) {
          bestCount = formCount;
          bestForm = form;
        }
      });
      return { label: bestForm, count: item.count, dates: item.dates };
    })
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));

  for (const token of recurringTokens) {
    if (selected.length >= maxThemes) break;
    selected.push(token);
  }

  return selected;
}

function renderThemeChips(container, noteEl, themes, { variant, entryCount, noneSavedText, fewEntriesText, noRepeatText }) {
  container.innerHTML = "";
  if (themes.length > 0) {
    noteEl.hidden = true;
    themes.forEach((theme) => {
      const chip = document.createElement("span");
      chip.className = `weekly-theme-chip weekly-theme-${variant}`;

      const word = document.createElement("span");
      word.className = "weekly-theme-word";
      word.textContent = theme.label;

      const count = document.createElement("span");
      count.className = "weekly-theme-count";
      count.textContent = `${theme.count}d`;
      chip.title = `Mentioned on ${theme.count} ${theme.count === 1 ? "day" : "days"}: ${theme.dates.map((d) => formatDisplayDate(d, { month: "short", day: "numeric" })).join(", ")}`;

      chip.append(word, count);
      container.appendChild(chip);
    });
    return;
  }

  noteEl.hidden = false;
  if (entryCount === 0) {
    noteEl.textContent = noneSavedText;
  } else if (entryCount === 1) {
    noteEl.textContent = fewEntriesText;
  } else {
    noteEl.textContent = noRepeatText;
  }
}

const CHALLENGE_KEYWORD_GROUPS = [
  {
    id: "blockers",
    label: "Blockers & delays",
    isBlocker: true,
    keywords: [
      "blocked", "blocker", "blockers", "stuck", "waiting", "on hold",
      "delayed", "delay", "delays", "dependency", "dependencies", "pending",
      "stalled", "unable", "cannot", "couldn't", "couldnt", "bottleneck"
    ]
  },
  {
    id: "time",
    label: "Time & deadlines",
    isBlocker: false,
    keywords: [
      "deadline", "deadlines", "late", "rushed", "rush", "behind",
      "behind schedule", "overrun", "schedule", "missed", "out of time",
      "overdue", "ran out of time"
    ]
  },
  {
    id: "focus",
    label: "Focus & distractions",
    isBlocker: false,
    keywords: [
      "focus", "unfocused", "distracted", "distraction", "distractions",
      "interrupted", "interruption", "interruptions", "procrastinate",
      "procrastinated", "procrastinating", "procrastination", "multitasking",
      "scattered", "notification", "notifications", "phone", "social media"
    ]
  },
  {
    id: "meetings",
    label: "Meetings & communication",
    isBlocker: false,
    keywords: [
      "meeting", "meetings", "call", "calls", "email", "emails", "message",
      "messages", "communication", "miscommunication", "unclear", "confusion",
      "handoff", "feedback", "alignment"
    ]
  },
  {
    id: "energy",
    label: "Energy & sleep",
    isBlocker: false,
    keywords: [
      "tired", "exhausted", "fatigue", "fatigued", "sleep", "slept",
      "insomnia", "burnout", "burned out", "drained", "low energy",
      "headache", "sick", "unwell", "restless"
    ]
  },
  {
    id: "stress",
    label: "Stress & overwhelm",
    isBlocker: false,
    keywords: [
      "stress", "stressed", "stressful", "anxious", "anxiety", "overwhelmed",
      "overwhelming", "pressure", "frustrated", "frustrating", "frustration",
      "worried", "worry", "upset", "tense", "panic"
    ]
  },
  {
    id: "workload",
    label: "Workload & priorities",
    isBlocker: false,
    keywords: [
      "workload", "overloaded", "overload", "backlog", "too much",
      "unplanned", "urgent", "interrupt", "scope", "overcommitted", "juggling"
    ]
  },
  {
    id: "technical",
    label: "Technical & tool issues",
    isBlocker: true,
    keywords: [
      "bug", "bugs", "error", "errors", "crash", "crashed", "broken",
      "failed", "failing", "failure", "issue", "issues", "outage",
      "internet", "wifi", "slow", "lag", "freeze", "laptop", "system"
    ]
  }
];

const CHALLENGE_SOURCE_FIELDS = [
  { key: "challenges", label: "What did not go well?" },
  { key: "note", label: "Tomorrow's improvement" }
];

function escapeRegExp(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function findMatchedKeywords(text, keywords) {
  const source = String(text || "");
  if (!source.trim()) return [];
  const lower = source.toLowerCase();
  const matched = [];
  const seen = new Set();

  keywords.forEach((kw) => {
    const pattern = new RegExp(`${escapeRegExp(kw)}(?=$|[^a-z0-9])`, "gi");
    let hit;
    while ((hit = pattern.exec(lower)) !== null) {
      const idx = hit.index;
      const beforeOk = idx === 0 || !/[a-z0-9]/i.test(lower[idx - 1]);
      if (beforeOk && !seen.has(kw)) {
        seen.add(kw);
        matched.push(kw);
        break;
      }
      if (pattern.lastIndex === hit.index) pattern.lastIndex += 1;
    }
  });

  return matched;
}

function analyzeWeeklyChallengesAndBlockers(entries) {
  const groupResults = CHALLENGE_KEYWORD_GROUPS.map((group) => ({
    ...group,
    matchedDates: new Set(),
    keywordDays: new Map(),
    matches: []
  }));

  const entryHighlights = new Map();
  let analyzedAnswers = 0;

  entries.forEach((entry) => {
    CHALLENGE_SOURCE_FIELDS.forEach((field) => {
      const text = String(entry[field.key] || "").trim();
      if (!text) return;
      analyzedAnswers += 1;

      groupResults.forEach((group) => {
        const keywords = findMatchedKeywords(text, group.keywords);
        if (!keywords.length) return;

        group.matchedDates.add(entry.date);
        keywords.forEach((kw) => {
          let dateSet = group.keywordDays.get(kw);
          if (!dateSet) {
            dateSet = new Set();
            group.keywordDays.set(kw, dateSet);
          }
          dateSet.add(entry.date);
        });

        group.matches.push({
          date: entry.date,
          mood: entry.mood,
          fieldKey: field.key,
          fieldLabel: field.label,
          text,
          keywords,
          isBlocker: group.isBlocker
        });

        const mapKey = `${entry.date}::${field.key}`;
        let rules = entryHighlights.get(mapKey);
        if (!rules) {
          rules = new Map();
          entryHighlights.set(mapKey, rules);
        }
        keywords.forEach((kw) => {
          rules.set(kw, Boolean(rules.get(kw) || group.isBlocker));
        });
      });
    });
  });

  const activeGroups = groupResults
    .filter((g) => g.matchedDates.size > 0)
    .map((g) => ({
      id: g.id,
      label: g.label,
      isBlocker: g.isBlocker,
      dayCount: g.matchedDates.size,
      dates: Array.from(g.matchedDates).sort((a, b) => b.localeCompare(a)),
      topKeywords: Array.from(g.keywordDays.entries())
        .map(([keyword, dateSet]) => ({ keyword, count: dateSet.size }))
        .sort((a, b) => b.count - a.count || a.keyword.localeCompare(b.keyword)),
      matches: g.matches.sort((a, b) => b.date.localeCompare(a.date))
    }))
    .sort((a, b) => b.dayCount - a.dayCount || Number(b.isBlocker) - Number(a.isBlocker) || a.label.localeCompare(b.label));

  const recurring = activeGroups.filter((g) => g.dayCount >= 2);
  const once = activeGroups.filter((g) => g.dayCount === 1);
  const blockerDays = new Set();
  activeGroups.filter((g) => g.isBlocker).forEach((g) => g.dates.forEach((d) => blockerDays.add(d)));

  return {
    entryCount: entries.length,
    analyzedAnswers,
    activeGroups,
    recurring,
    once,
    blockerDayCount: blockerDays.size,
    entryHighlights
  };
}

function appendHighlightedText(container, text, keywordMap) {
  const source = String(text || "");
  if (!keywordMap || keywordMap.size === 0) {
    container.textContent = source;
    return;
  }

  const terms = Array.from(keywordMap.keys()).sort((a, b) => b.length - a.length);
  const pattern = new RegExp(`(${terms.map(escapeRegExp).join("|")})(?=$|[^a-z0-9])`, "gi");
  let cursor = 0;
  let match;

  while ((match = pattern.exec(source)) !== null) {
    const start = match.index;
    const matchedText = match[0];
    const beforeOk = start === 0 || !/[a-z0-9]/i.test(source[start - 1]);
    if (!beforeOk) {
      pattern.lastIndex = start + 1;
      continue;
    }

    if (start > cursor) {
      container.appendChild(document.createTextNode(source.slice(cursor, start)));
    }

    const mark = document.createElement("mark");
    const isBlocker = Boolean(keywordMap.get(matchedText.toLowerCase()));
    mark.className = isBlocker ? "kw-mark kw-mark-blocker" : "kw-mark kw-mark-challenge";
    mark.textContent = matchedText;
    container.appendChild(mark);
    cursor = start + matchedText.length;
  }

  if (cursor < source.length) {
    container.appendChild(document.createTextNode(source.slice(cursor)));
  }
}

function renderWeeklyKeywordLegend() {
  if (!els.weeklyKeywordsList || els.weeklyKeywordsList.childElementCount > 0) return;
  CHALLENGE_KEYWORD_GROUPS.forEach((group) => {
    const li = document.createElement("li");
    const label = document.createElement("strong");
    label.textContent = `${group.label}: `;
    const list = document.createElement("span");
    list.textContent = group.keywords.join(", ");
    li.append(label, list);
    els.weeklyKeywordsList.appendChild(li);
  });
}

function renderWeeklyChallengeAnalysis(weekEntries) {
  renderWeeklyKeywordLegend();
  const analysis = analyzeWeeklyChallengesAndBlockers(weekEntries);

  // Clear stale category filter if it no longer matches the active week
  if (
    state.weeklySelectedCategory &&
    !analysis.activeGroups.some((g) => g.id === state.weeklySelectedCategory)
  ) {
    state.weeklySelectedCategory = "";
  }

  if (els.weeklyRecurringCount) {
    els.weeklyRecurringCount.textContent = `${analysis.recurring.length} recurring`;
    els.weeklyRecurringCount.classList.toggle("has-recurring", analysis.recurring.length > 0);
  }

  if (els.weeklyAnalysisSummary) {
    if (analysis.entryCount === 0) {
      els.weeklyAnalysisSummary.textContent =
        "No saved reflections for this 7-day window yet — real entries will be analyzed here automatically.";
    } else if (analysis.activeGroups.length === 0) {
      els.weeklyAnalysisSummary.textContent =
        `Analyzed ${analysis.entryCount} saved ${analysis.entryCount === 1 ? "reflection" : "reflections"} (${analysis.analyzedAnswers} answers) — no challenge or blocker keywords matched.`;
    } else {
      const blockerText =
        analysis.blockerDayCount > 0
          ? ` · blocker terms on ${analysis.blockerDayCount} ${analysis.blockerDayCount === 1 ? "day" : "days"}`
          : "";
      els.weeklyAnalysisSummary.textContent =
        `Analyzed ${analysis.entryCount} saved ${analysis.entryCount === 1 ? "reflection" : "reflections"}: ${analysis.recurring.length} recurring pattern${analysis.recurring.length === 1 ? "" : "s"}${blockerText}.`;
    }
  }

  const hasMatches = analysis.activeGroups.length > 0;
  if (els.weeklyAnalysisBody) els.weeklyAnalysisBody.hidden = !hasMatches;
  if (els.weeklyAnalysisEmpty) {
    els.weeklyAnalysisEmpty.hidden = hasMatches;
    if (!hasMatches) {
      els.weeklyAnalysisEmpty.textContent =
        analysis.entryCount === 0
          ? "Nothing to analyze yet for this week. Save a daily reflection to detect recurring challenges and blockers from your own entries."
          : "No challenge or blocker keywords matched your saved answers this week. Try reviewing the raw entries in Common challenges below.";
    }
  }

  if (hasMatches) {
    // Recurring (2+ days)
    els.weeklyRecurringCategories.innerHTML = "";
    if (analysis.recurring.length === 0) {
      els.weeklyRecurringSection.hidden = false;
      const noneMsg = document.createElement("p");
      noneMsg.className = "weekly-theme-note";
      noneMsg.textContent =
        analysis.entryCount < 2
          ? "Save reflections on at least 2 days in this week to spot recurring challenges or blockers."
          : "No challenge or blocker category repeated across 2+ days this week. Single-day matches are listed below.";
      els.weeklyRecurringCategories.appendChild(noneMsg);
    } else {
      els.weeklyRecurringSection.hidden = false;
      analysis.recurring.forEach((group) => {
        const btn = document.createElement("button");
        btn.type = "button";
        const isSelected = state.weeklySelectedCategory === group.id;
        btn.className = `weekly-cat-card${group.isBlocker ? " is-blocker" : ""}${isSelected ? " is-selected" : ""}`;
        btn.setAttribute("aria-pressed", String(isSelected));

        const top = document.createElement("div");
        top.className = "weekly-cat-top";

        const title = document.createElement("span");
        title.className = "weekly-cat-title";
        title.textContent = group.label;

        const badge = document.createElement("span");
        badge.className = `weekly-cat-badge${group.isBlocker ? " badge-blocker" : ""}`;
        badge.textContent = `${group.isBlocker ? "Blocker · " : ""}${group.dayCount} days`;

        top.append(title, badge);

        const kwRow = document.createElement("span");
        kwRow.className = "weekly-cat-keywords";
        kwRow.textContent = `Matched: ${group.topKeywords.slice(0, 4).map((k) => `${k.keyword} (${k.count}d)`).join(", ")}`;

        const datesRow = document.createElement("span");
        datesRow.className = "weekly-cat-dates";
        datesRow.textContent = group.dates.map((d) => formatDisplayDate(d, { weekday: "short", month: "short", day: "numeric" })).join(" · ");

        btn.append(top, kwRow, datesRow);
        btn.addEventListener("click", () => {
          state.weeklySelectedCategory = state.weeklySelectedCategory === group.id ? "" : group.id;
          renderWeeklySummary();
        });
        els.weeklyRecurringCategories.appendChild(btn);
      });
    }

    // Mentioned once
    els.weeklyOnceCategories.innerHTML = "";
    els.weeklyOnceSection.hidden = analysis.once.length === 0;
    analysis.once.forEach((group) => {
      const chip = document.createElement("button");
      chip.type = "button";
      const isSelected = state.weeklySelectedCategory === group.id;
      chip.className = `weekly-theme-chip ${group.isBlocker ? "weekly-theme-blocker" : "weekly-theme-challenge"}${isSelected ? " is-selected" : ""}`;
      chip.setAttribute("aria-pressed", String(isSelected));

      const label = document.createElement("span");
      label.textContent = group.label;

      const count = document.createElement("span");
      count.className = "weekly-theme-count";
      count.textContent = group.isBlocker ? "blocker · 1d" : "1d";

      chip.append(label, count);
      chip.addEventListener("click", () => {
        state.weeklySelectedCategory = state.weeklySelectedCategory === group.id ? "" : group.id;
        renderWeeklySummary();
      });
      els.weeklyOnceCategories.appendChild(chip);
    });

    if (els.weeklyClearCategoryBtn) {
      els.weeklyClearCategoryBtn.hidden = !state.weeklySelectedCategory;
    }

    // Matched excerpts list
    const selectedGroup = state.weeklySelectedCategory
      ? analysis.activeGroups.find((g) => g.id === state.weeklySelectedCategory)
      : null;

    let displayMatches = [];
    if (selectedGroup) {
      displayMatches = selectedGroup.matches;
      els.weeklyMatchHeading.textContent = `${selectedGroup.label} — matched answers`;
    } else {
      // Show unique (date, field) matches from recurring categories first, or all blockers if none recurring
      const seen = new Set();
      const sourceGroups = analysis.recurring.length > 0 ? analysis.recurring : analysis.activeGroups;
      sourceGroups.forEach((group) => {
        group.matches.forEach((m) => {
          const key = `${m.date}::${m.fieldKey}`;
          if (!seen.has(key)) {
            seen.add(key);
            displayMatches.push(m);
          }
        });
      });
      displayMatches.sort((a, b) => b.date.localeCompare(a.date));
      els.weeklyMatchHeading.textContent =
        analysis.recurring.length > 0
          ? "Saved answers with recurring challenges & blockers"
          : "Saved answers matching challenge or blocker keywords";
    }

    els.weeklyMatchCount.textContent = `${displayMatches.length} ${displayMatches.length === 1 ? "excerpt" : "excerpts"}`;
    els.weeklyMatchResults.hidden = displayMatches.length === 0;
    els.weeklyMatchList.innerHTML = "";

    displayMatches.forEach((match) => {
      const ruleMap = analysis.entryHighlights.get(`${match.date}::${match.fieldKey}`) || new Map();
      const hasBlockerTerm = Array.from(ruleMap.values()).some(Boolean);

      const item = document.createElement("div");
      item.className = `weekly-insight-item ${hasBlockerTerm ? "weekly-item-blocker" : "weekly-item-challenge"}`;

      const top = document.createElement("div");
      top.className = "weekly-insight-top";

      const metaWrap = document.createElement("div");
      metaWrap.className = "weekly-match-meta-wrap";

      const meta = document.createElement("span");
      meta.className = "weekly-insight-meta";
      const m = findMood(match.mood);
      meta.textContent = `${formatDisplayDate(match.date, { weekday: "short", month: "short", day: "numeric" })}${m ? " · " + m.emoji + " " + m.label : ""}`;

      const fieldTag = document.createElement("span");
      fieldTag.className = "weekly-field-tag";
      fieldTag.textContent = match.fieldLabel;

      metaWrap.append(meta, fieldTag);

      const actions = document.createElement("div");
      actions.className = "weekly-insight-actions";

      const openBtn = document.createElement("button");
      openBtn.type = "button";
      openBtn.className = "weekly-inline-btn";
      openBtn.textContent = "Open";
      openBtn.addEventListener("click", () => openDiaryEntry(match.date));

      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "weekly-inline-btn";
      editBtn.textContent = "Edit";
      editBtn.addEventListener("click", () => openReflectionForEditing(match.date));

      const taskSource = {
        type: hasBlockerTerm ? "blocker" : (match.fieldKey === "note" ? "improvement" : "challenge"),
        date: match.date,
        label: `${formatDisplayDate(match.date, { month: "short", day: "numeric" })} · ${match.fieldKey === "note" ? "Improvement" : hasBlockerTerm ? "Blocker" : "Challenge"}`,
        key: `${match.date}::${match.fieldKey}`
      };
      const taskBtn = createConvertToTaskButton(match.text, taskSource, {
        ariaLabel: `Add "${formatDisplayDate(match.date)}" ${match.fieldLabel.toLowerCase()} to Tomorrow's Priorities`
      });

      actions.append(taskBtn, openBtn, editBtn);
      top.append(metaWrap, actions);

      const text = document.createElement("p");
      text.className = "weekly-insight-text";
      appendHighlightedText(text, match.text, ruleMap);

      item.append(top, text);
      els.weeklyMatchList.appendChild(item);
    });
  } else if (els.weeklyClearCategoryBtn) {
    els.weeklyClearCategoryBtn.hidden = true;
  }

  return analysis;
}

function renderInsightEntriesList(container, emptyEl, entries, fieldName, { variant, highlightMap = null }) {
  const withText = entries.filter((entry) => entry[fieldName] && entry[fieldName].trim());
  container.innerHTML = "";
  emptyEl.hidden = withText.length > 0;

  withText.forEach((entry) => {
    const item = document.createElement("div");
    item.className = `weekly-insight-item weekly-item-${variant}`;

    const top = document.createElement("div");
    top.className = "weekly-insight-top";

    const meta = document.createElement("span");
    meta.className = "weekly-insight-meta";
    const m = findMood(entry.mood);
    meta.textContent = `${formatDisplayDate(entry.date, { weekday: "short", month: "short", day: "numeric" })}${m ? " · " + m.emoji + " " + m.label : ""}`;

    const actions = document.createElement("div");
    actions.className = "weekly-insight-actions";

    const openBtn = document.createElement("button");
    openBtn.type = "button";
    openBtn.className = "weekly-inline-btn";
    openBtn.textContent = "Open";
    openBtn.setAttribute("aria-label", `Open reflection from ${formatDisplayDate(entry.date)}`);
    openBtn.addEventListener("click", () => openDiaryEntry(entry.date));

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "weekly-inline-btn";
    editBtn.textContent = "Edit";
    editBtn.setAttribute("aria-label", `Edit reflection from ${formatDisplayDate(entry.date)}`);
    editBtn.addEventListener("click", () => openReflectionForEditing(entry.date));

    actions.append(openBtn, editBtn);
    if (fieldName === "challenges" || fieldName === "note") {
      const entryRules = highlightMap ? highlightMap.get(`${entry.date}::${fieldName}`) : null;
      const hasBlocker = entryRules ? Array.from(entryRules.values()).some(Boolean) : false;
      const source = {
        type: fieldName === "note" ? "improvement" : hasBlocker ? "blocker" : "challenge",
        date: entry.date,
        label: `${formatDisplayDate(entry.date, { month: "short", day: "numeric" })} · ${fieldName === "note" ? "Improvement" : hasBlocker ? "Blocker" : "Challenge"}`,
        key: `${entry.date}::${fieldName}`
      };
      actions.insertBefore(
        createConvertToTaskButton(entry[fieldName].trim(), source),
        openBtn
      );
    }
    top.append(meta, actions);

    const text = document.createElement("p");
    text.className = "weekly-insight-text";
    const entryRules = highlightMap ? highlightMap.get(`${entry.date}::${fieldName}`) : null;
    appendHighlightedText(text, entry[fieldName].trim(), entryRules);

    item.append(top, text);
    container.appendChild(item);
  });

  return withText.length;
}

function computeStreak() {
  const todayKey = getTodayKey();
  const cursor = parseDateKey(todayKey);
  if (!state.reflections[todayKey]) cursor.setDate(cursor.getDate() - 1);

  let streak = 0;
  while (state.reflections[toDateKey(cursor)]) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

function countWords(text) {
  const trimmed = text.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

function renderWeeklySummary() {
  const offset = Math.max(0, state.weeklyOffset || 0);
  state.weeklyOffset = offset;
  const keys = getLast7DateKeys(offset);
  const todayKey = getTodayKey();
  const firstLabel = formatDisplayDate(keys[0], { month: "short", day: "numeric" });
  const lastLabel = formatDisplayDate(keys[keys.length - 1], { month: "short", day: "numeric", year: "numeric" });
  const windowLabel = offset === 0 ? "Your last 7 days" : offset === 1 ? "Previous week" : `${offset + 1} weeks ago`;
  els.weeklyRange.textContent = `${firstLabel} – ${lastLabel} · ${windowLabel}`;

  if (els.weeklyThisBtn) els.weeklyThisBtn.disabled = offset === 0;
  if (els.weeklyNextBtn) els.weeklyNextBtn.disabled = offset === 0;

  const weekEntries = keys.map((k) => state.reflections[k]).filter(Boolean).sort((a, b) => b.date.localeCompare(a.date));
  const completedEntries = weekEntries.filter(isCompletedReflection);
  const allCompletedTotal = Object.values(state.reflections).filter(isCompletedReflection).length;
  const partialCount = weekEntries.length - completedEntries.length;

  els.statWeeklyEntries.textContent = String(completedEntries.length);
  if (els.statWeeklyEntriesNote) {
    const partialSuffix = partialCount > 0 ? ` (${partialCount} partial)` : "";
    els.statWeeklyEntriesNote.textContent = `of 7 days${partialSuffix} · ${allCompletedTotal} total saved`;
  }

  const streak = computeStreak();
  els.statStreak.textContent = `${streak} ${streak === 1 ? "day" : "days"}`;

  // 7-day completion tracker
  const completionPct = Math.round((completedEntries.length / 7) * 100);
  if (els.weeklyCompletionText) {
    els.weeklyCompletionText.textContent =
      completedEntries.length === 7
        ? "All 7 days completed — steady work."
        : `${completedEntries.length} of 7 days completed${partialCount > 0 ? ` · ${partialCount} partial` : ""}`;
  }
  if (els.weeklyCompletionPct) els.weeklyCompletionPct.textContent = `${completionPct}%`;
  if (els.weeklyCompletionBar) els.weeklyCompletionBar.setAttribute("aria-valuenow", String(completionPct));
  if (els.weeklyCompletionFill) els.weeklyCompletionFill.style.width = `${completionPct}%`;

  if (els.weeklyDayGrid) {
    els.weeklyDayGrid.innerHTML = "";
    keys.forEach((key) => {
      const entry = state.reflections[key] || null;
      const completed = isCompletedReflection(entry);
      const partial = Boolean(entry && !completed);
      const isToday = key === todayKey;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("role", "listitem");
      btn.className = "weekly-day-chip";
      if (completed) btn.classList.add("is-complete");
      else if (partial) btn.classList.add("is-partial");
      if (isToday) btn.classList.add("is-today");

      const statusText = completed ? "Completed" : partial ? "Partial" : "Not logged";
      btn.setAttribute("aria-label", `${formatDisplayDate(key)}: ${statusText}. ${entry ? "Open in diary" : "Write reflection"}`);
      btn.title = `${formatDisplayDate(key)} — ${statusText}`;

      const weekday = document.createElement("span");
      weekday.className = "weekly-day-name";
      weekday.textContent = formatDisplayDate(key, { weekday: "short" });

      const num = document.createElement("span");
      num.className = "weekly-day-num";
      num.textContent = formatDisplayDate(key, { day: "numeric" });

      const mark = document.createElement("span");
      mark.className = "weekly-day-mark";
      mark.setAttribute("aria-hidden", "true");
      mark.textContent = completed ? "✓" : partial ? "•" : "–";

      btn.append(weekday, num, mark);
      btn.addEventListener("click", () => {
        if (entry) openDiaryEntry(key);
        else openReflectionForEditing(key);
      });
      els.weeklyDayGrid.appendChild(btn);
    });
  }

  // Keyword analysis of recurring challenges & blockers from saved entries
  const challengeAnalysis = renderWeeklyChallengeAnalysis(weekEntries);

  // Common challenges & positive achievements from saved entries
  const challengeEntries = weekEntries.filter((entry) => entry.challenges && entry.challenges.trim());
  const challengeThemes = extractRecurringThemes(challengeEntries, "challenges");
  if (els.weeklyChallengesCount) {
    els.weeklyChallengesCount.textContent = String(challengeEntries.length);
  }
  renderThemeChips(els.weeklyChallengeThemes, els.weeklyChallengeThemesNote, challengeThemes, {
    variant: "challenge",
    entryCount: challengeEntries.length,
    noneSavedText: "Save reflections during the week to surface recurring challenges.",
    fewEntriesText: "Log one more reflection to spot challenges that repeat across days.",
    noRepeatText: "No repeating challenge keywords this week — each hurdle below was unique."
  });
  renderInsightEntriesList(els.weeklyChallengesList, els.weeklyChallengesEmpty, challengeEntries, "challenges", {
    variant: "challenge",
    highlightMap: challengeAnalysis.entryHighlights
  });

  const achievementEntries = weekEntries.filter((entry) => entry.wins && entry.wins.trim());
  const achievementThemes = extractRecurringThemes(achievementEntries, "wins");
  if (els.weeklyAchievementsCount) {
    els.weeklyAchievementsCount.textContent = String(achievementEntries.length);
  }
  renderThemeChips(els.weeklyAchievementThemes, els.weeklyAchievementThemesNote, achievementThemes, {
    variant: "achievement",
    entryCount: achievementEntries.length,
    noneSavedText: "Save reflections during the week to highlight recurring positive themes.",
    fewEntriesText: "Log one more reflection to spot positive habits that repeat across days.",
    noRepeatText: "Varied wins this week — every achievement below stands on its own."
  });
  renderInsightEntriesList(els.weeklyAchievementsList, els.weeklyAchievementsEmpty, achievementEntries, "wins", {
    variant: "achievement"
  });

  const moodCounts = {};
  let words = 0;
  weekEntries.forEach((entry) => {
    if (entry.mood) moodCounts[entry.mood] = (moodCounts[entry.mood] || 0) + 1;
    words += countWords(`${entry.wins || ""} ${entry.challenges || ""} ${entry.note || ""}`);
  });

  let topMoodId = "";
  let topCount = 0;
  Object.entries(moodCounts).forEach(([id, count]) => {
    if (count > topCount) {
      topMoodId = id;
      topCount = count;
    }
  });
  const topMood = findMood(topMoodId);
  els.statTopMood.textContent = topMood ? `${topMood.emoji} ${topMood.label}` : "—";
  els.statWords.textContent = String(words);

  // Mood breakdown bars
  els.moodBreakdown.innerHTML = "";
  const maxMood = Math.max(1, ...MOODS.map((m) => moodCounts[m.id] || 0));
  MOODS.forEach((m) => {
    const count = moodCounts[m.id] || 0;
    const row = document.createElement("div");
    row.className = "mood-breakdown-row";

    const labelRow = document.createElement("div");
    labelRow.className = "topic-row";
    const name = document.createElement("span");
    name.textContent = `${m.emoji} ${m.label}`;
    const num = document.createElement("span");
    num.className = "topic-count";
    num.textContent = String(count);
    labelRow.append(name, num);

    const bar = document.createElement("div");
    bar.className = "topic-bar";
    bar.setAttribute("aria-hidden", "true");
    const fill = document.createElement("span");
    fill.className = "topic-bar-fill";
    fill.style.width = count ? `${Math.max(12, (count / maxMood) * 100)}%` : "0%";
    bar.appendChild(fill);

    row.append(labelRow, bar);
    els.moodBreakdown.appendChild(row);
  });

  // Highlights
  els.weeklyHighlights.innerHTML = "";
  els.weeklyEmpty.hidden = weekEntries.length > 0;
  if (els.weeklyEmptyText) {
    els.weeklyEmptyText.textContent =
      offset === 0
        ? "No reflections from the last 7 days yet. A single line today is a lovely place to begin."
        : "No saved reflections found for this 7-day range.";
  }
  weekEntries.forEach((entry) => {
    const item = document.createElement("div");
    item.className = "week-highlight";

    const left = document.createElement("div");
    const meta = document.createElement("div");
    meta.className = "week-highlight-meta";
    const m = findMood(entry.mood);
    meta.textContent = `${formatDisplayDate(entry.date, { weekday: "short", month: "short", day: "numeric" })}${m ? " · " + m.emoji + " " + m.label : ""}`;

    const snippet = document.createElement("p");
    snippet.className = "week-highlight-text";
    snippet.textContent = getEntrySnippet(entry, 110) || "Reflection saved";

    left.append(meta, snippet);

    const actions = document.createElement("div");
    actions.className = "week-highlight-actions";

    const openBtn = document.createElement("button");
    openBtn.type = "button";
    openBtn.className = "text-btn";
    openBtn.textContent = "Open";
    openBtn.addEventListener("click", () => {
      openDiaryEntry(entry.date);
    });

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "text-btn";
    editBtn.textContent = "Edit";
    editBtn.setAttribute("aria-label", `Edit reflection from ${formatDisplayDate(entry.date)}`);
    editBtn.addEventListener("click", () => {
      openReflectionForEditing(entry.date);
    });

    actions.append(openBtn, editBtn);
    item.append(left, actions);
    els.weeklyHighlights.appendChild(item);
  });
}

/* ---------- Dashboard overview ---------- */
function openTodayReflection() {
  openReflectionForEditing(getTodayKey());
}

function renderDashboardOverview() {
  const now = new Date();
  const todayKey = getTodayKey();
  const todayEntry = state.reflections[todayKey] || null;

  // Today's date card & header date (single source of truth)
  renderDateAndGreeting(now);
  els.dashHeroReflectBtn.textContent = todayEntry ? "Edit today's reflection" : "Write today's reflection";

  // Reflection progress: the 3 daily reflection questions
  const parts = todayEntry
    ? [
        Boolean(todayEntry.wins && todayEntry.wins.trim()),
        Boolean(todayEntry.challenges && todayEntry.challenges.trim()),
        Boolean(todayEntry.note && todayEntry.note.trim())
      ]
    : [false, false, false];
  const filledCount = parts.filter(Boolean).length;
  const percent = Math.round((filledCount / parts.length) * 100);

  els.dashReflectionPercent.textContent = `${percent}%`;
  els.dashReflectionParts.textContent = todayEntry
    ? `${filledCount} of ${parts.length} questions answered`
    : "3 reflection questions";
  els.dashReflectionFill.style.width = `${percent}%`;
  els.dashReflectionBar.setAttribute("aria-valuenow", String(percent));

  els.dashReflectionStatus.classList.remove("is-done", "is-progress");
  if (filledCount === parts.length) {
    els.dashReflectionStatus.textContent = "Completed ✓";
    els.dashReflectionStatus.classList.add("is-done");
  } else if (todayEntry || filledCount > 0) {
    els.dashReflectionStatus.textContent = "In progress";
    els.dashReflectionStatus.classList.add("is-progress");
  } else {
    els.dashReflectionStatus.textContent = "Not started";
  }

  els.dashContinueBtn.textContent = todayEntry ? "Open today's reflection →" : "Start today's reflection →";

  // Weekly activity (actual completed reflections from saved data)
  const weekKeys = getLast7DateKeys(0);
  const weekEntries = weekKeys.map((key) => state.reflections[key]).filter(Boolean);
  const weekCompletedCount = weekEntries.filter(isCompletedReflection).length;
  const weekPartialCount = weekEntries.length - weekCompletedCount;
  const streak = computeStreak();
  els.dashWeekProgressText.textContent = `${weekCompletedCount} of the last 7 days completed${weekPartialCount > 0 ? ` (${weekPartialCount} partial)` : ""}${streak > 1 ? ` · ${streak}-day streak` : ""}`;

  // Completed reflections summary (actual saved data)
  const allEntries = getSortedReflections();
  const completedReflections = allEntries.filter(isCompletedReflection);
  const partialReflections = allEntries.length - completedReflections.length;
  els.dashCompletedTotal.textContent = String(completedReflections.length);
  els.dashCompletedCaption.textContent =
    completedReflections.length === 1 ? "reflection completed" : "reflections completed";
  els.dashCompletedWeekText.textContent =
    `${weekCompletedCount} in the last 7 days${partialReflections > 0 ? ` · ${partialReflections} partial` : ""}`;
  els.dashCompletedBadge.textContent = String(completedReflections.length);

  // Connect live weekly recurring challenge/blocker analysis to Dashboard
  if (els.dashPatternsBtn) {
    const analysis = analyzeWeeklyChallengesAndBlockers(weekEntries);
    const recCount = analysis.recurring.length;
    if (recCount > 0) {
      els.dashPatternsBtn.hidden = false;
      els.dashPatternsBtn.classList.toggle("has-blocker", analysis.blockerDayCount > 0);
      els.dashPatternsBtn.textContent =
        `${recCount} recurring ${recCount === 1 ? "pattern" : "patterns"}${analysis.blockerDayCount > 0 ? " (blockers)" : ""} this week →`;
    } else {
      els.dashPatternsBtn.hidden = true;
    }
  }

  // Task completion & upcoming priorities summary (actual saved data)
  const totalTasks = state.priorities.length;
  const pending = state.priorities.filter((p) => !p.done);
  const doneCount = totalTasks - pending.length;
  const taskPercent = totalTasks > 0 ? Math.round((doneCount / totalTasks) * 100) : 0;

  if (els.dashTaskPercent) els.dashTaskPercent.textContent = `${taskPercent}%`;
  if (els.dashTaskFill) els.dashTaskFill.style.width = `${taskPercent}%`;
  if (els.dashTaskBar) els.dashTaskBar.setAttribute("aria-valuenow", String(taskPercent));

  if (els.dashTaskStatus) {
    els.dashTaskStatus.classList.remove("is-done", "is-progress");
    if (totalTasks === 0) {
      els.dashTaskStatus.textContent = "No tasks";
    } else if (doneCount === totalTasks) {
      els.dashTaskStatus.textContent = "All done ✓";
      els.dashTaskStatus.classList.add("is-done");
    } else if (doneCount > 0) {
      els.dashTaskStatus.textContent = "In progress";
      els.dashTaskStatus.classList.add("is-progress");
    } else {
      els.dashTaskStatus.textContent = "Pending";
    }
  }

  els.dashUpcomingCount.textContent = String(pending.length);
  if (els.dashUpcomingCaption) {
    els.dashUpcomingCaption.innerHTML = "";
    const countSpan = document.createElement("span");
    countSpan.id = "dashUpcomingCount";
    countSpan.textContent = String(pending.length);
    els.dashUpcomingCount = countSpan;
    els.dashUpcomingCaption.append(
      countSpan,
      document.createTextNode(pending.length === 1 ? " task left" : " tasks left")
    );
  }
  els.dashUpcomingBadge.textContent = String(pending.length);
  els.dashPrioritySummaryText.textContent =
    totalTasks > 0
      ? `${doneCount} of ${totalTasks} ${totalTasks === 1 ? "task" : "tasks"} completed`
      : "No tasks added yet — ready for tomorrow";

  const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  els.dashPrioritiesForDate.textContent = `Planned for ${formatDisplayDate(toDateKey(tomorrow), { weekday: "long", month: "short", day: "numeric" })} · ${doneCount}/${totalTasks} done`;

  // Completed reflections list (most recent 4)
  els.dashCompletedList.innerHTML = "";
  const recent = allEntries.slice(0, 4);
  els.dashCompletedEmpty.hidden = recent.length > 0;

  recent.forEach((entry) => {
    const li = document.createElement("li");
    li.className = "dash-reflection-item";

    const info = document.createElement("div");
    info.className = "dash-reflection-info";

    const meta = document.createElement("div");
    meta.className = "dash-reflection-meta";
    const dateSpan = document.createElement("span");
    dateSpan.className = "dash-reflection-date";
    dateSpan.textContent = entry.date === todayKey ? "Today" : formatDisplayDate(entry.date, { weekday: "short", month: "short", day: "numeric" });
    meta.appendChild(dateSpan);

    const mood = findMood(entry.mood);
    if (mood) {
      const moodSpan = document.createElement("span");
      moodSpan.className = "mood-badge dash-mood-badge";
      moodSpan.textContent = `${mood.emoji} ${mood.label}`;
      meta.appendChild(moodSpan);
    }

    const snippet = document.createElement("p");
    snippet.className = "dash-reflection-snippet";
    snippet.textContent = getEntrySnippet(entry, 130) || "Reflection saved";

    info.append(meta, snippet);

    const actions = document.createElement("div");
    actions.className = "dash-reflection-actions";

    const openBtn = document.createElement("button");
    openBtn.type = "button";
    openBtn.className = "btn btn-subtle btn-xs";
    openBtn.textContent = "Open";
    openBtn.setAttribute("aria-label", `Open reflection from ${formatDisplayDate(entry.date)}`);
    openBtn.addEventListener("click", () => {
      openDiaryEntry(entry.date);
    });

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "btn btn-subtle btn-xs";
    editBtn.textContent = "Edit";
    editBtn.setAttribute("aria-label", `Edit reflection from ${formatDisplayDate(entry.date)}`);
    editBtn.addEventListener("click", () => {
      openReflectionForEditing(entry.date);
    });

    actions.append(openBtn, editBtn);
    li.append(info, actions);
    els.dashCompletedList.appendChild(li);
  });

  // Upcoming priorities list
  if (
    state.dashEditingPriorityId &&
    !pending.some((item) => item.id === state.dashEditingPriorityId)
  ) {
    state.dashEditingPriorityId = "";
  }
  els.dashPrioritiesList.innerHTML = "";
  els.dashPrioritiesEmpty.hidden = pending.length > 0;
  if (pending.length === 0) {
    els.dashPrioritiesEmptyText.textContent = doneCount > 0
      ? "Every priority for tomorrow is checked off. Lovely work!"
      : "No upcoming priorities yet. Add one above to plan a lighter tomorrow.";
  }

  pending.forEach((item) => {
    const isEditing = state.dashEditingPriorityId === item.id;
    const li = document.createElement("li");
    li.className = "priority-item dash-priority-item" + (isEditing ? " is-editing" : "");

    if (isEditing) {
      li.appendChild(
        createPriorityEditForm(item, {
          onSave: (nextText) => {
            const res = updatePriorityText(item.id, nextText);
            if (res.updated) {
              state.dashEditingPriorityId = "";
              renderPriorities();
            }
            return res;
          },
          onCancel: () => {
            state.dashEditingPriorityId = "";
            renderDashboardOverview();
          }
        })
      );
      els.dashPrioritiesList.appendChild(li);
      return;
    }

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "priority-checkbox";
    checkbox.checked = false;
    checkbox.setAttribute("aria-label", `Mark "${item.text}" as done`);
    checkbox.addEventListener("change", () => {
      togglePriorityDone(item.id, checkbox.checked);
    });

    const content = document.createElement("div");
    content.className = "priority-content";

    const text = document.createElement("span");
    text.className = "priority-text";
    text.textContent = item.text;
    content.appendChild(text);

    if (item.source && item.source.label) {
      if (item.source.date && state.reflections[item.source.date]) {
        const srcBtn = document.createElement("button");
        srcBtn.type = "button";
        srcBtn.className = `priority-source-badge badge-${item.source.type || "insight"}`;
        srcBtn.textContent = `From ${item.source.label}`;
        srcBtn.title = "Open source reflection in My Diary";
        srcBtn.addEventListener("click", () => openDiaryEntry(item.source.date));
        content.appendChild(srcBtn);
      } else {
        const srcSpan = document.createElement("span");
        srcSpan.className = `priority-source-badge badge-${item.source.type || "insight"}`;
        srcSpan.textContent = `From ${item.source.label}`;
        content.appendChild(srcSpan);
      }
    }

    const actions = document.createElement("div");
    actions.className = "priority-item-actions";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "weekly-inline-btn priority-edit-btn";
    editBtn.textContent = "Edit";
    editBtn.setAttribute("aria-label", `Edit priority "${item.text}"`);
    editBtn.addEventListener("click", () => {
      state.dashEditingPriorityId = item.id;
      renderDashboardOverview();
      const input = els.dashPrioritiesList.querySelector(".priority-edit-input");
      if (input) {
        input.focus();
        input.select();
      }
    });

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "saved-remove";
    removeBtn.textContent = "×";
    removeBtn.setAttribute("aria-label", `Delete priority "${item.text}"`);
    removeBtn.title = "Delete";
    removeBtn.addEventListener("click", () => {
      deletePriority(item.id);
    });

    actions.append(editBtn, removeBtn);
    li.append(checkbox, content, actions);
    els.dashPrioritiesList.appendChild(li);
  });

  els.dashPrioritiesFootNote.hidden = doneCount === 0;
  els.dashPrioritiesFootNote.textContent = `${doneCount} of ${totalTasks} ${totalTasks === 1 ? "task" : "tasks"} completed — manage all under Manage.`;
}

/* ---------- Tomorrow's Priorities ---------- */
let priorityNoticeTimer = null;

function hidePriorityNotice() {
  if (priorityNoticeTimer) {
    clearTimeout(priorityNoticeTimer);
    priorityNoticeTimer = null;
  }
  if (els.priorityNotice) {
    els.priorityNotice.hidden = true;
    els.priorityNotice.textContent = "";
    delete els.priorityNotice.dataset.tone;
  }
}

function showPriorityNotice(message, tone = "success") {
  if (!els.priorityNotice) return;
  hidePriorityNotice();
  els.priorityNotice.textContent = message;
  els.priorityNotice.dataset.tone = tone;
  els.priorityNotice.hidden = false;
  priorityNoticeTimer = setTimeout(hidePriorityNotice, 5000);
}

function truncateTaskText(text, maxLen = 140) {
  const normalized = String(text || "").replace(/\s+/g, " ").trim();
  if (normalized.length <= maxLen) return normalized;
  const sliced = normalized.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  return `${(lastSpace > 40 ? sliced.slice(0, lastSpace) : sliced).trim()}…`;
}

function normalizeTaskText(text) {
  return String(text || "").replace(/\s+/g, " ").trim().toLowerCase();
}

function findMatchingPriority(taskText, sourceKey = "") {
  const normText = normalizeTaskText(truncateTaskText(taskText));
  return (
    state.priorities.find((item) => {
      if (sourceKey && item.source && item.source.key === sourceKey) return true;
      return normText && normalizeTaskText(item.text) === normText;
    }) || null
  );
}

function savePriorities() {
  const ok = saveJson(PRIORITIES_KEY, state.priorities);
  if (!ok) {
    showPriorityNotice("Couldn't save tasks — browser localStorage is unavailable or full.", "error");
  }
  return ok;
}

function clearPriorityDraftSource() {
  state.priorityDraftSource = null;
  if (els.priorityDraftHint) els.priorityDraftHint.hidden = true;
  if (els.priorityDraftHintText) els.priorityDraftHintText.textContent = "";
}

function addPriority(text, source = null) {
  const trimmed = truncateTaskText(text, 140);
  if (!trimmed) return { added: false, reason: "empty" };

  const sourceKey = source && typeof source.key === "string" ? source.key : "";
  if (findMatchingPriority(trimmed, sourceKey)) {
    return { added: false, reason: "duplicate" };
  }

  const nowIso = new Date().toISOString();
  const item = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    text: trimmed,
    done: false,
    createdAt: nowIso,
    updatedAt: nowIso
  };
  if (source && typeof source.label === "string" && source.label.trim()) {
    item.source = {
      type: typeof source.type === "string" ? source.type : "insight",
      date: isValidDateKey(source.date) ? source.date : "",
      label: source.label.trim(),
      key: sourceKey
    };
  }

  state.priorities.push(item);
  savePriorities();
  renderPriorities();
  if (state.view === "weekly") renderWeeklySummary();
  return { added: true, item };
}

function updatePriorityText(id, nextText) {
  const item = state.priorities.find((p) => p.id === id);
  if (!item) return { updated: false, reason: "missing" };

  const trimmed = truncateTaskText(nextText, 140);
  if (!trimmed) return { updated: false, reason: "empty" };

  const normNext = normalizeTaskText(trimmed);
  const duplicate = state.priorities.some(
    (p) => p.id !== id && normalizeTaskText(p.text) === normNext
  );
  if (duplicate) return { updated: false, reason: "duplicate" };

  const changed = item.text !== trimmed;
  item.text = trimmed;
  item.updatedAt = new Date().toISOString();
  const saved = savePriorities();
  if (changed && saved) {
    showPriorityNotice("Priority updated.");
  }
  return { updated: true, changed, item };
}

function togglePriorityDone(id, nextDone) {
  const item = state.priorities.find((p) => p.id === id);
  if (!item) return false;
  item.done = Boolean(nextDone);
  item.updatedAt = new Date().toISOString();
  if (item.done && state.dashEditingPriorityId === id) {
    state.dashEditingPriorityId = "";
  }
  savePriorities();
  renderPriorities();
  return true;
}

function deletePriority(id) {
  const target = state.priorities.find((p) => p.id === id);
  if (!target) return false;
  state.priorities = state.priorities.filter((p) => p.id !== id);
  if (state.editingPriorityId === id) state.editingPriorityId = "";
  if (state.dashEditingPriorityId === id) state.dashEditingPriorityId = "";
  const saved = savePriorities();
  renderPriorities();
  if (state.view === "weekly") renderWeeklySummary();
  if (saved) {
    showPriorityNotice(`Deleted "${truncateTaskText(target.text, 56)}".`, "info");
  }
  return true;
}

function createPriorityEditForm(item, { onSave, onCancel }) {
  const form = document.createElement("form");
  form.className = "priority-edit-form";

  const input = document.createElement("input");
  input.type = "text";
  input.className = "text-input priority-edit-input";
  input.value = item.text;
  input.maxLength = 140;
  input.setAttribute("aria-label", `Edit priority "${item.text}"`);
  input.autocomplete = "off";

  const actions = document.createElement("div");
  actions.className = "priority-edit-actions";

  const saveBtn = document.createElement("button");
  saveBtn.type = "submit";
  saveBtn.className = "btn btn-primary btn-xs";
  saveBtn.textContent = "Save";

  const cancelBtn = document.createElement("button");
  cancelBtn.type = "button";
  cancelBtn.className = "btn btn-subtle btn-xs";
  cancelBtn.textContent = "Cancel";
  cancelBtn.addEventListener("click", onCancel);

  const errorEl = document.createElement("p");
  errorEl.className = "priority-edit-error";
  errorEl.hidden = true;

  input.addEventListener("input", () => {
    errorEl.hidden = true;
    errorEl.textContent = "";
  });

  input.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      onCancel();
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const res = onSave(input.value);
    if (!res.updated) {
      errorEl.hidden = false;
      errorEl.textContent =
        res.reason === "empty"
          ? "Priority text cannot be empty."
          : res.reason === "duplicate"
            ? "Another priority already has that text."
            : "Couldn't update this priority.";
      input.focus();
    }
  });

  actions.append(saveBtn, cancelBtn);
  form.append(input, actions, errorEl);
  return form;
}

function createConvertToTaskButton(taskText, source, { ariaLabel = "" } = {}) {
  const existing = findMatchingPriority(taskText, source && source.key ? source.key : "");
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = `weekly-inline-btn weekly-task-btn${existing ? " is-added" : ""}`;
  btn.textContent = existing ? "Added ✓" : "+ Task";
  btn.disabled = Boolean(existing);
  btn.setAttribute(
    "aria-label",
    ariaLabel || (existing ? "Already added to Tomorrow's Priorities" : "Convert this insight into a task for tomorrow")
  );
  btn.title = existing ? "Already in Tomorrow's Priorities" : "Add to Tomorrow's Priorities";

  btn.addEventListener("click", () => {
    const result = addPriority(taskText, source);
    if (result.added) {
      btn.textContent = "Added ✓";
      btn.classList.add("is-added");
      btn.disabled = true;
      btn.title = "Added to Tomorrow's Priorities";
      showPriorityNotice(`Added to Tomorrow's Priorities: "${truncateTaskText(taskText, 64)}"`);
    } else if (result.reason === "duplicate") {
      btn.textContent = "Added ✓";
      btn.classList.add("is-added");
      btn.disabled = true;
    }
  });
  return btn;
}

function buildReflectionInsights() {
  const weekKeys = getLast7DateKeys(0);
  const weekEntries = weekKeys
    .map((k) => state.reflections[k])
    .filter(Boolean)
    .sort((a, b) => b.date.localeCompare(a.date));

  const analysis = analyzeWeeklyChallengesAndBlockers(weekEntries);
  const insights = [];

  // 1. Recurring challenges & blockers from the current week (2+ days)
  analysis.recurring.forEach((group) => {
    const suggestedTask = `Address recurring ${group.isBlocker ? "blocker" : "challenge"}: ${group.label} (${group.topKeywords.slice(0, 2).map((k) => k.keyword).join(", ")})`;
    insights.push({
      id: `recurring::${group.id}`,
      category: "recurring",
      type: group.isBlocker ? "blocker" : "recurring",
      badgeText: group.isBlocker ? `Recurring blocker · ${group.dayCount}d` : `Recurring · ${group.dayCount}d`,
      date: group.dates[0] || "",
      dateLabel: group.dates.map((d) => formatDisplayDate(d, { month: "short", day: "numeric" })).join(" · "),
      excerpt: `Matched keywords across ${group.dayCount} days: ${group.topKeywords.slice(0, 5).map((k) => `${k.keyword} (${k.count}d)`).join(", ")}`,
      taskText: truncateTaskText(suggestedTask, 140),
      source: {
        type: group.isBlocker ? "blocker" : "recurring",
        date: group.dates[0] || "",
        label: `Recurring · ${group.label}`,
        key: `recurring::${group.id}::${weekKeys[0]}`
      },
      highlightRules: null
    });
  });

  // 2. Saved reflection improvement notes & challenges from the current week (newest first)
  weekEntries.forEach((entry) => {
    const dateShort = formatDisplayDate(entry.date, { weekday: "short", month: "short", day: "numeric" });
    const sourceDateShort = formatDisplayDate(entry.date, { month: "short", day: "numeric" });

    if (entry.note && entry.note.trim()) {
      const text = entry.note.trim();
      insights.push({
        id: `${entry.date}::note`,
        category: "improvement",
        type: "improvement",
        badgeText: "Improvement",
        date: entry.date,
        dateLabel: dateShort,
        excerpt: text,
        taskText: truncateTaskText(text, 140),
        source: {
          type: "improvement",
          date: entry.date,
          label: `${sourceDateShort} · Improvement`,
          key: `${entry.date}::note`
        },
        highlightRules: analysis.entryHighlights.get(`${entry.date}::note`) || null
      });
    }

    if (entry.challenges && entry.challenges.trim()) {
      const text = entry.challenges.trim();
      const rules = analysis.entryHighlights.get(`${entry.date}::challenges`) || null;
      const isBlocker = rules ? Array.from(rules.values()).some(Boolean) : false;
      insights.push({
        id: `${entry.date}::challenges`,
        category: "challenge",
        type: isBlocker ? "blocker" : "challenge",
        badgeText: isBlocker ? "Blocker" : "Challenge",
        date: entry.date,
        dateLabel: dateShort,
        excerpt: text,
        taskText: truncateTaskText(isBlocker ? `Unblock: ${text}` : `Follow up on: ${text}`, 140),
        source: {
          type: isBlocker ? "blocker" : "challenge",
          date: entry.date,
          label: `${sourceDateShort} · ${isBlocker ? "Blocker" : "Challenge"}`,
          key: `${entry.date}::challenges`
        },
        highlightRules: rules
      });
    }
  });

  return { insights, weekEntryCount: weekEntries.length };
}

function renderPriorityInsights() {
  if (!els.priorityInsightsList || !els.priorityInsightsEmpty) return;

  const { insights, weekEntryCount } = buildReflectionInsights();
  const filter = state.priorityInsightFilter || "all";

  document.querySelectorAll("[data-insight-filter]").forEach((chip) => {
    chip.setAttribute("aria-pressed", String(chip.dataset.insightFilter === filter));
  });

  const filtered = insights.filter((item) => {
    if (filter === "all") return true;
    return item.category === filter;
  });

  if (els.priorityInsightsCount) {
    els.priorityInsightsCount.textContent = String(filtered.length);
  }
  if (els.priorityInsightsSub) {
    els.priorityInsightsSub.textContent =
      weekEntryCount === 0
        ? "No saved reflections from the last 7 days yet — real insights will appear here after you save one."
        : `Pulled from ${weekEntryCount} saved ${weekEntryCount === 1 ? "reflection" : "reflections"} from the last 7 days (no fake data).`;
  }

  els.priorityInsightsList.innerHTML = "";
  els.priorityInsightsEmpty.hidden = filtered.length > 0;

  if (filtered.length === 0) {
    if (els.priorityInsightsEmptyText) {
      if (weekEntryCount === 0) {
        els.priorityInsightsEmptyText.textContent =
          "No saved reflections from the last 7 days yet. Write a reflection to turn your own insights into tasks for tomorrow.";
      } else if (filter === "recurring") {
        els.priorityInsightsEmptyText.textContent =
          "No recurring challenge or blocker patterns detected yet this week (needs 2+ days matching the same category).";
      } else {
        els.priorityInsightsEmptyText.textContent = "No insights match this filter for the current week.";
      }
    }
    if (els.priorityWriteReflectionBtn) {
      els.priorityWriteReflectionBtn.hidden = weekEntryCount > 0;
    }
    return;
  }

  filtered.forEach((insight) => {
    const existing = findMatchingPriority(insight.taskText, insight.source.key);
    const card = document.createElement("article");
    card.className = `priority-insight-item type-${insight.type}`;

    const top = document.createElement("div");
    top.className = "priority-insight-top";

    const badges = document.createElement("div");
    badges.className = "priority-insight-badges";

    const typeBadge = document.createElement("span");
    typeBadge.className = `priority-type-badge badge-${insight.type}`;
    typeBadge.textContent = insight.badgeText;

    const dateSpan = document.createElement("span");
    dateSpan.className = "priority-insight-date";
    dateSpan.textContent = insight.dateLabel;

    badges.append(typeBadge, dateSpan);
    top.appendChild(badges);

    const excerpt = document.createElement("p");
    excerpt.className = "priority-insight-text";
    appendHighlightedText(excerpt, insight.excerpt, insight.highlightRules);

    const taskPreview = document.createElement("p");
    taskPreview.className = "priority-task-preview";
    const previewLabel = document.createElement("span");
    previewLabel.textContent = "Task: ";
    const previewVal = document.createElement("strong");
    previewVal.textContent = insight.taskText;
    taskPreview.append(previewLabel, previewVal);

    const actions = document.createElement("div");
    actions.className = "priority-insight-actions";

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = `btn btn-sm ${existing ? "btn-subtle" : "btn-primary"} priority-convert-btn`;
    addBtn.textContent = existing ? "Added ✓" : "+ Add as task";
    addBtn.disabled = Boolean(existing);
    addBtn.addEventListener("click", () => {
      const res = addPriority(insight.taskText, insight.source);
      if (res.added) {
        showPriorityNotice(`Added task from ${insight.source.label}.`);
      } else if (res.reason === "duplicate") {
        showPriorityNotice("That task is already in Tomorrow's Priorities.", "info");
      }
    });

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "btn btn-subtle btn-sm priority-edit-task-btn";
    editBtn.textContent = "Edit first";
    editBtn.addEventListener("click", () => {
      state.priorityDraftSource = insight.source;
      els.priorityInput.value = insight.taskText;
      if (els.priorityDraftHint && els.priorityDraftHintText) {
        els.priorityDraftHintText.textContent = `Drafting task from ${insight.source.label} — edit above and click Add priority.`;
        els.priorityDraftHint.hidden = false;
      }
      els.priorityInput.focus();
      els.priorityInput.select();
    });

    actions.append(addBtn, editBtn);
    if (insight.date && state.reflections[insight.date]) {
      const openBtn = document.createElement("button");
      openBtn.type = "button";
      openBtn.className = "weekly-inline-btn";
      openBtn.textContent = "View entry";
      openBtn.addEventListener("click", () => openDiaryEntry(insight.date));
      actions.appendChild(openBtn);
    }

    card.append(top, excerpt, taskPreview, actions);
    els.priorityInsightsList.appendChild(card);
  });
}

function renderPriorities() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowKey = toDateKey(tomorrow);
  els.priorityDateLabel.textContent = `For ${formatDisplayDate(tomorrowKey)} — choose a few gentle intentions or convert insights from your reflections.`;

  const total = state.priorities.length;
  const doneCount = state.priorities.filter((p) => p.done).length;
  const activeCount = total - doneCount;

  if (els.priorityFilterAll) els.priorityFilterAll.textContent = `All (${total})`;
  if (els.priorityFilterActive) els.priorityFilterActive.textContent = `Active (${activeCount})`;
  if (els.priorityFilterCompleted) els.priorityFilterCompleted.textContent = `Completed (${doneCount})`;

  const statusFilter = state.priorityStatusFilter || "all";
  document.querySelectorAll("[data-priority-filter]").forEach((chip) => {
    chip.setAttribute("aria-pressed", String(chip.dataset.priorityFilter === statusFilter));
  });

  if (
    state.editingPriorityId &&
    !state.priorities.some((item) => item.id === state.editingPriorityId)
  ) {
    state.editingPriorityId = "";
  }

  const visiblePriorities = state.priorities.filter((item) => {
    if (statusFilter === "active") return !item.done;
    if (statusFilter === "completed") return item.done;
    return true;
  });

  els.priorityList.innerHTML = "";
  els.priorityEmpty.hidden = visiblePriorities.length > 0;
  if (visiblePriorities.length === 0) {
    if (total === 0) {
      els.priorityEmpty.textContent =
        "No priorities yet. Add one small thing you'd love to get done tomorrow, or convert an insight from your saved reflections below.";
    } else if (statusFilter === "active") {
      els.priorityEmpty.textContent = "All caught up — every priority is marked completed.";
    } else if (statusFilter === "completed") {
      els.priorityEmpty.textContent = "No completed priorities yet. Tick a checkbox once you finish a task.";
    }
  }

  visiblePriorities.forEach((item) => {
    const isEditing = state.editingPriorityId === item.id;
    const li = document.createElement("li");
    li.className =
      "priority-item" +
      (item.done ? " is-done" : "") +
      (isEditing ? " is-editing" : "");

    if (isEditing) {
      li.appendChild(
        createPriorityEditForm(item, {
          onSave: (nextText) => {
            const res = updatePriorityText(item.id, nextText);
            if (res.updated) {
              state.editingPriorityId = "";
              renderPriorities();
              if (state.view === "weekly") renderWeeklySummary();
            }
            return res;
          },
          onCancel: () => {
            state.editingPriorityId = "";
            renderPriorities();
          }
        })
      );
      els.priorityList.appendChild(li);
      return;
    }

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "priority-checkbox";
    checkbox.checked = item.done;
    checkbox.setAttribute("aria-label", `Mark "${item.text}" as ${item.done ? "not done" : "done"}`);
    checkbox.addEventListener("change", () => {
      togglePriorityDone(item.id, checkbox.checked);
    });

    const content = document.createElement("div");
    content.className = "priority-content";

    const text = document.createElement("span");
    text.className = "priority-text";
    text.textContent = item.text;
    content.appendChild(text);

    if (item.source && item.source.label) {
      if (item.source.date && state.reflections[item.source.date]) {
        const srcBtn = document.createElement("button");
        srcBtn.type = "button";
        srcBtn.className = `priority-source-badge badge-${item.source.type || "insight"}`;
        srcBtn.textContent = `From ${item.source.label}`;
        srcBtn.title = "Open source reflection in My Diary";
        srcBtn.addEventListener("click", () => openDiaryEntry(item.source.date));
        content.appendChild(srcBtn);
      } else {
        const srcSpan = document.createElement("span");
        srcSpan.className = `priority-source-badge badge-${item.source.type || "insight"}`;
        srcSpan.textContent = `From ${item.source.label}`;
        content.appendChild(srcSpan);
      }
    }

    const actions = document.createElement("div");
    actions.className = "priority-item-actions";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "weekly-inline-btn priority-edit-btn";
    editBtn.textContent = "Edit";
    editBtn.setAttribute("aria-label", `Edit priority "${item.text}"`);
    editBtn.addEventListener("click", () => {
      state.editingPriorityId = item.id;
      renderPriorities();
      const input = els.priorityList.querySelector(".priority-edit-input");
      if (input) {
        input.focus();
        input.select();
      }
    });

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "saved-remove";
    removeBtn.textContent = "×";
    removeBtn.setAttribute("aria-label", `Delete priority "${item.text}"`);
    removeBtn.title = "Delete";
    removeBtn.addEventListener("click", () => {
      deletePriority(item.id);
    });

    actions.append(editBtn, removeBtn);
    li.append(checkbox, content, actions);
    els.priorityList.appendChild(li);
  });

  els.prioritySummary.textContent = `${doneCount} of ${total} completed`;
  els.clearCompletedBtn.disabled = doneCount === 0;
  renderPriorityInsights();
  renderDashboardOverview();
}

/* ---------- Events ---------- */
function enterApp({ focusMain = true } = {}) {
  els.welcomeScreen.hidden = true;
  els.appShell.hidden = false;
  document.body.classList.add("app-started");
  window.scrollTo(0, 0);
  if (focusMain) els.mainContent.focus({ preventScroll: true });
}

function handleLocationChange() {
  const slug = window.location.hash.replace(/^#/, "");
  if (slug === "top") return;

  const validSlugs = Object.values(VIEW_SLUGS);
  if (els.appShell.hidden) {
    if (validSlugs.includes(slug)) {
      enterApp({ focusMain: false });
    } else {
      return;
    }
  }

  const next = viewFromHash();
  if (next !== state.view) {
    switchView(next, { updateHash: false, scroll: false });
  }
}

function initEvents() {
  els.startReflectionBtn.addEventListener("click", () => enterApp({ focusMain: true }));

  if (els.welcomeDiaryLink) {
    els.welcomeDiaryLink.addEventListener("click", (event) => {
      event.preventDefault();
      enterApp({ focusMain: false });
      switchView("diary");
    });
  }

  window.addEventListener("storage", (event) => {
    if (event.key !== REFLECTIONS_KEY && event.key !== null) return;
    state.reflections = loadStoredReflections();
    renderDiary();
    renderWeeklySummary();
    renderDashboardOverview();
    if (!els.reflectionDate.value || els.reflectionDate.value === reflectionFormDate) {
      syncReflectionEditModeUI();
    }
  });

  els.backToTop.addEventListener("click", (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  els.brandHomeLink.addEventListener("click", (event) => {
    event.preventDefault();
    switchView("dashboard");
  });

  document.querySelectorAll("[data-nav-view]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      switchView(link.dataset.navView);
    });
  });

  els.savedNavLink.addEventListener("click", (event) => {
    event.preventDefault();
    state.savedOnly = true;
    switchView("dashboard", { scroll: false });
    refreshAll();
    document.getElementById("feedSection").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  els.footerSavedLink.addEventListener("click", (event) => {
    event.preventDefault();
    state.savedOnly = true;
    switchView("dashboard", { scroll: false });
    refreshAll();
    document.getElementById("feedSection").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  window.addEventListener("popstate", handleLocationChange);
  window.addEventListener("hashchange", handleLocationChange);

  els.themeToggle.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Ignore storage errors.
    }
  });

  els.searchInput.addEventListener("input", (event) => {
    state.search = event.target.value;
    if (state.view !== "dashboard") {
      switchView("dashboard", { scroll: false });
      document.getElementById("feedSection").scrollIntoView({ behavior: "smooth", block: "start" });
    }
    renderFeed();
  });

  els.progressActionBtn.addEventListener("click", () => {
    if (state.readIds.length === STORIES.length) {
      state.readIds = [];
    } else {
      state.readIds = STORIES.map((s) => s.id);
    }
    saveStoredIds(READ_KEY, state.readIds);
    renderFeed();
    renderProgress();
  });

  els.clearFiltersBtn.addEventListener("click", resetFilters);
  els.resetFiltersBtn.addEventListener("click", resetFilters);

  els.dialogCloseBtn.addEventListener("click", () => els.storyDialog.close());
  els.dialogSaveBtn.addEventListener("click", () => {
    if (state.activeStoryId !== null) toggleSave(state.activeStoryId);
  });

  els.storyDialog.addEventListener("click", (event) => {
    if (event.target === els.storyDialog) els.storyDialog.close();
  });

  // Reflection events
  els.reflectionDate.addEventListener("change", () => {
    const value = els.reflectionDate.value;
    const todayKey = getTodayKey();
    if (value && isValidDateKey(value) && value <= todayKey) {
      loadReflectionForDate(value);
    } else {
      els.reflectionDate.value = reflectionFormDate || todayKey;
      syncReflectionEditModeUI();
      setReflectionStatus("Please choose a valid reflection date (today or earlier).", "warning");
    }
  });
  REFLECTION_FIELD_RULES.forEach((rule) => {
    rule.el.addEventListener("input", () => handleReflectionFieldInput(rule));
  });
  els.saveReflectionBtn.addEventListener("click", saveReflection);
  els.cancelEditReflectionBtn.addEventListener("click", cancelReflectionEdit);
  els.viewDiaryBtn.addEventListener("click", () => switchView("diary"));
  els.diaryWriteBtn.addEventListener("click", openTodayReflection);
  els.writeFirstEntryBtn.addEventListener("click", openTodayReflection);
  els.diarySearch.addEventListener("input", renderDiary);
  els.diarySearch.addEventListener("search", renderDiary);
  els.diarySearch.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && (els.diarySearch.value || state.diaryQuickFilter)) {
      event.preventDefault();
      event.stopPropagation();
      clearDiarySearch();
    }
  });
  if (els.diarySearchClear) {
    els.diarySearchClear.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      els.diarySearch.value = "";
      renderDiary();
      els.diarySearch.focus();
    });
  }
  if (els.diaryFilterClear) {
    els.diaryFilterClear.addEventListener("click", clearDiarySearch);
  }
  document.querySelectorAll("[data-diary-filter]").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.diaryQuickFilter = chip.dataset.diaryFilter || "";
      renderDiary();
    });
  });

  // Weekly events
  els.weeklyStartBtn.addEventListener("click", () => switchView("reflection"));
  if (els.weeklyClearCategoryBtn) {
    els.weeklyClearCategoryBtn.addEventListener("click", () => {
      state.weeklySelectedCategory = "";
      renderWeeklySummary();
    });
  }
  if (els.weeklyPrevBtn) {
    els.weeklyPrevBtn.addEventListener("click", () => {
      state.weeklyOffset += 1;
      state.weeklySelectedCategory = "";
      renderWeeklySummary();
    });
  }
  if (els.weeklyThisBtn) {
    els.weeklyThisBtn.addEventListener("click", () => {
      state.weeklyOffset = 0;
      state.weeklySelectedCategory = "";
      renderWeeklySummary();
    });
  }
  if (els.weeklyNextBtn) {
    els.weeklyNextBtn.addEventListener("click", () => {
      if (state.weeklyOffset > 0) {
        state.weeklyOffset -= 1;
        state.weeklySelectedCategory = "";
        renderWeeklySummary();
      }
    });
  }

  // Reflection -> Tomorrow's Priorities shortcut
  if (els.reflectionToPriorityBtn) {
    els.reflectionToPriorityBtn.addEventListener("click", () => {
      const noteText = (els.promptNote.value || "").trim();
      if (!noteText) {
        setReflectionStatus("Write an answer to “What can I improve tomorrow?” first.", "error");
        els.promptNote.focus();
        return;
      }
      const date = els.reflectionDate.value || getTodayKey();
      const source = {
        type: "improvement",
        date,
        label: `${formatDisplayDate(date, { month: "short", day: "numeric" })} · Improvement`,
        key: `${date}::note`
      };
      const result = addPriority(noteText, source);
      if (result.added) {
        setReflectionStatus("Added to Tomorrow's Priorities.");
      } else if (result.reason === "duplicate") {
        setReflectionStatus("Already added to Tomorrow's Priorities.", "warning");
      }
    });
  }

  // Priorities events
  els.priorityForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!els.priorityInput.value.trim()) {
      els.priorityInput.focus();
      return;
    }
    const source = state.priorityDraftSource;
    const result = addPriority(els.priorityInput.value, source);
    if (result.added) {
      els.priorityInput.value = "";
      clearPriorityDraftSource();
      showPriorityNotice(source ? `Added task from ${source.label}.` : "Added priority for tomorrow.");
    } else if (result.reason === "duplicate") {
      showPriorityNotice("That priority is already on your list.", "info");
    }
    els.priorityInput.focus();
  });
  if (els.priorityDraftCancelBtn) {
    els.priorityDraftCancelBtn.addEventListener("click", () => {
      els.priorityInput.value = "";
      clearPriorityDraftSource();
      els.priorityInput.focus();
    });
  }
  if (els.priorityWriteReflectionBtn) {
    els.priorityWriteReflectionBtn.addEventListener("click", () => switchView("reflection"));
  }
  document.querySelectorAll("[data-insight-filter]").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.priorityInsightFilter = chip.dataset.insightFilter || "all";
      renderPriorityInsights();
    });
  });

  // Dashboard overview events
  els.dashHeroReflectBtn.addEventListener("click", openTodayReflection);
  els.dashContinueBtn.addEventListener("click", openTodayReflection);
  els.dashFirstReflectionBtn.addEventListener("click", openTodayReflection);

  els.dashHeroDiaryBtn.addEventListener("click", () => switchView("diary"));
  els.dashStatDiaryBtn.addEventListener("click", () => switchView("diary"));
  els.dashViewAllDiaryBtn.addEventListener("click", () => switchView("diary"));

  els.dashStatPrioritiesBtn.addEventListener("click", () => switchView("priorities"));
  els.dashManagePrioritiesBtn.addEventListener("click", () => switchView("priorities"));
  if (els.dashPatternsBtn) {
    els.dashPatternsBtn.addEventListener("click", () => {
      state.weeklyOffset = 0;
      state.weeklySelectedCategory = "";
      switchView("weekly");
    });
  }

  // Keep Dashboard, Weekly Summary, Diary, and Priorities synced across browser tabs
  window.addEventListener("storage", (event) => {
    if (!event.key) return;
    if (event.key === REFLECTIONS_KEY) {
      state.reflections = loadStoredReflections();
      renderDiary();
      renderWeeklySummary();
      renderPriorities();
    } else if (event.key === PRIORITIES_KEY) {
      state.priorities = loadPriorities();
      renderPriorities();
      renderWeeklySummary();
    } else if (event.key === SAVED_KEY || event.key === READ_KEY) {
      state.savedIds = loadStoredIds(SAVED_KEY);
      state.readIds = loadStoredIds(READ_KEY);
      refreshAll();
    } else if (event.key === THEME_KEY) {
      applyTheme(event.newValue || "light");
    }
  });

  els.dashPriorityForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!els.dashPriorityInput.value.trim()) {
      els.dashPriorityInput.focus();
      return;
    }
    addPriority(els.dashPriorityInput.value);
    els.dashPriorityInput.value = "";
    els.dashPriorityInput.focus();
  });

  document.querySelectorAll("[data-priority-filter]").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.priorityStatusFilter = chip.dataset.priorityFilter || "all";
      state.editingPriorityId = "";
      renderPriorities();
    });
  });

  els.clearCompletedBtn.addEventListener("click", () => {
    const removedCount = state.priorities.filter((p) => p.done).length;
    if (removedCount === 0) return;
    if (
      state.editingPriorityId &&
      state.priorities.some((p) => p.id === state.editingPriorityId && p.done)
    ) {
      state.editingPriorityId = "";
    }
    state.priorities = state.priorities.filter((p) => !p.done);
    const saved = savePriorities();
    renderPriorities();
    if (state.view === "weekly") renderWeeklySummary();
    if (saved) {
      showPriorityNotice(`Cleared ${removedCount} completed ${removedCount === 1 ? "priority" : "priorities"}.`, "info");
    }
  });

  document.addEventListener("keydown", (event) => {
    const tag = event.target.tagName;
    const isTyping = tag === "INPUT" || tag === "TEXTAREA" || event.target.isContentEditable;
    if (event.key === "/" && !isTyping && !els.storyDialog.open && els.appShell.hidden === false) {
      event.preventDefault();
      if (state.view !== "dashboard") switchView("dashboard", { scroll: false });
      els.searchInput.focus();
    }
  });
}

initTheme();
renderHeader();
els.reflectionDate.value = getTodayKey();
els.reflectionDate.max = getTodayKey();
refreshAll();
renderPriorities();
renderDiary();
renderWeeklySummary();
switchView(viewFromHash(), { updateHash: false, scroll: false });
if (Object.values(VIEW_SLUGS).includes(window.location.hash.replace(/^#/, ""))) {
  enterApp({ focusMain: false });
}
initEvents();
initDateAutoRefresh();
initReflectionTimer();
