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
const SAVED_KEY = "dailybrief.saved.v1";
const READ_KEY = "dailybrief.read.v1";
const THEME_KEY = "dailybrief.theme";

const state = {
  category: "All",
  search: "",
  savedOnly: false,
  savedIds: loadStoredIds(SAVED_KEY),
  readIds: loadStoredIds(READ_KEY),
  activeStoryId: null
};

const els = {
  welcomeScreen: document.getElementById("welcomeScreen"),
  startReflectionBtn: document.getElementById("startReflectionBtn"),
  appShell: document.getElementById("appShell"),
  mainContent: document.getElementById("mainContent"),
  dateText: document.getElementById("dateText"),
  greeting: document.getElementById("greeting"),
  statStories: document.getElementById("statStories"),
  statMinutes: document.getElementById("statMinutes"),
  themeToggle: document.getElementById("themeToggle"),
  searchInput: document.getElementById("searchInput"),
  navList: document.getElementById("navList"),
  savedNavLink: document.getElementById("savedNavLink"),
  savedCount: document.getElementById("savedCount"),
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
  resetFiltersBtn: document.getElementById("resetFiltersBtn"),
  sideSavedCount: document.getElementById("sideSavedCount"),
  savedList: document.getElementById("savedList"),
  savedEmpty: document.getElementById("savedEmpty"),
  topicList: document.getElementById("topicList"),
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

/* ---------- Storage helpers ---------- */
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

/* ---------- Header & progress ---------- */
function renderHeader() {
  const now = new Date();
  els.dateText.textContent = now.toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric"
  });

  const hour = now.getHours();
  els.greeting.textContent = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  const totalMinutes = STORIES.reduce((sum, s) => sum + s.minutes, 0);
  els.statStories.textContent = `${STORIES.length} stories`;
  els.statMinutes.textContent = `~${totalMinutes} min calm read`;
  els.copyrightText.textContent = `© ${now.getFullYear()} DailyBrief · Sample digest content`;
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

/* ---------- Navigation ---------- */
function renderNav() {
  els.navList.innerHTML = "";

  CATEGORIES.forEach((category) => {
    const li = document.createElement("li");
    const link = document.createElement("a");
    link.href = "#feedSection";
    link.textContent = category === "All" ? "Overview" : category;

    if (!state.savedOnly && state.category === category) {
      link.setAttribute("aria-current", "page");
    }

    link.addEventListener("click", () => {
      state.category = category;
      state.savedOnly = false;
      renderNav();
      renderFeed();
      renderTopics();
    });

    li.appendChild(link);
    els.navList.appendChild(li);
  });

  if (state.savedOnly) {
    els.savedNavLink.setAttribute("aria-current", "page");
  } else {
    els.savedNavLink.removeAttribute("aria-current");
  }

  const savedLabel = String(state.savedIds.length);
  els.savedCount.textContent = savedLabel;
  els.sideSavedCount.textContent = savedLabel;
}

/* ---------- Shared pieces ---------- */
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

/* ---------- Main feed ---------- */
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
  els.resultsStatus.textContent = state.savedOnly
    ? `${countLabel} bookmarked`
    : `${countLabel} found`;

  els.clearFiltersBtn.hidden = state.category === "All" && !state.savedOnly && !query;

  els.featuredCard.hidden = !showFeatured;
  if (showFeatured) {
    renderFeatured(STORIES[0]);
  }

  els.storiesGrid.innerHTML = "";
  gridStories.forEach((story) => els.storiesGrid.appendChild(createStoryCard(story)));

  els.emptyState.hidden = filtered.length > 0;
}

/* ---------- Sidebar widgets ---------- */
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
      renderNav();
      renderFeed();
      renderTopics();
    });

    li.appendChild(btn);
    els.topicList.appendChild(li);
  });
}

/* ---------- Actions ---------- */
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
  renderNav();
  renderFeed();
  renderSavedWidget();
  renderTopics();
  renderProgress();
}

/* ---------- Dialog ---------- */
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

/* ---------- Events ---------- */
function initEvents() {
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
    renderFeed();
  });

  els.savedNavLink.addEventListener("click", () => {
    state.savedOnly = true;
    renderNav();
    renderFeed();
    renderTopics();
  });

  els.footerSavedLink.addEventListener("click", () => {
    state.savedOnly = true;
    renderNav();
    renderFeed();
    renderTopics();
  });

  document.querySelectorAll("[data-footer-cat]").forEach((link) => {
    link.addEventListener("click", () => {
      state.category = link.dataset.footerCat;
      state.savedOnly = false;
      renderNav();
      renderFeed();
      renderTopics();
    });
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

  document.addEventListener("keydown", (event) => {
    const tag = event.target.tagName;
    const isTyping = tag === "INPUT" || tag === "TEXTAREA" || event.target.isContentEditable;
    if (event.key === "/" && !isTyping && !els.storyDialog.open && els.appShell.hidden === false) {
      event.preventDefault();
      els.searchInput.focus();
    }
  });

  els.startReflectionBtn.addEventListener("click", () => {
    els.welcomeScreen.hidden = true;
    els.appShell.hidden = false;
    document.body.classList.add("app-started");
    window.scrollTo(0, 0);
    els.mainContent.focus({ preventScroll: true });
  });
}

initTheme();
renderHeader();
refreshAll();
initEvents();
