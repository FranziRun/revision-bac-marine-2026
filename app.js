const DATA_PATHS = {
  index: "contenu/index.json",
  schedule: "site-data/schedule.json",
  subjects: "site-data/subjects.json",
  sources: "annales-maths/sources.json"
};

const STORAGE_PREFIX = "marine-bac-2026";

const state = {
  index: null,
  schedule: null,
  subjects: null,
  sources: null,
  itemsById: new Map(),
  sessions: [],
  currentView: "dashboard",
  currentFilter: "all"
};

document.addEventListener("DOMContentLoaded", init);

async function init() {
  try {
    const [index, schedule, subjects, sources] = await Promise.all([
      fetchJson(DATA_PATHS.index),
      fetchJson(DATA_PATHS.schedule),
      fetchJson(DATA_PATHS.subjects),
      fetchJson(DATA_PATHS.sources)
    ]);

    state.index = index;
    state.schedule = schedule;
    state.subjects = subjects;
    state.sources = sources;
    state.itemsById = new Map(index.items.map((item) => [item.id, item]));
    state.sessions = flattenSessions(schedule.days);

    configureLibraries();
    bindNavigation();
    bindReader();
    bindReset();
    renderAll();
    setView("dashboard");
    refreshIcons();
  } catch (error) {
    document.querySelector(".main-panel").innerHTML = `
      <div class="empty-state">
        Impossible de charger le site de revision. Verifie que le site est servi par un petit serveur local ou par GitHub Pages.
        <pre>${escapeHtml(error.message)}</pre>
      </div>
    `;
  }
}

async function fetchJson(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`Chargement impossible : ${path}`);
  return response.json();
}

function configureLibraries() {
  if (window.marked) {
    marked.setOptions({
      gfm: true,
      breaks: false,
      mangle: false,
      headerIds: false
    });
  }

  if (window.mermaid) {
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: "loose",
      theme: "neutral"
    });
  }
}

function bindNavigation() {
  document.querySelectorAll(".nav-item").forEach((button) => {
    button.addEventListener("click", () => setView(button.dataset.view));
  });
}

function bindReader() {
  const dialog = document.getElementById("reader-dialog");
  document.getElementById("reader-close").addEventListener("click", () => dialog.close());
  document.getElementById("reader-print").addEventListener("click", printOpenContent);
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
}

async function printOpenContent() {
  const body = document.getElementById("reader-body");
  await typesetMath(body);
  window.print();
}

function bindReset() {
  document.getElementById("reset-progress").addEventListener("click", () => {
    const ok = window.confirm("Remettre a zero la progression locale de Marine ?");
    if (!ok) return;
    Object.keys(localStorage)
      .filter((key) => key.startsWith(STORAGE_PREFIX))
      .forEach((key) => localStorage.removeItem(key));
    renderAll();
  });
}

function renderAll() {
  renderDashboard();
  renderPlanning();
  renderSubjectView("philosophie", document.getElementById("philosophie-content"));
  renderSubjectView("physique-chimie", document.getElementById("physique-content"));
  renderMaths();
  renderProgression();
  refreshIcons();
}

function setView(view) {
  state.currentView = view;
  document.querySelectorAll(".nav-item").forEach((button) => {
    button.classList.toggle("active", button.dataset.view === view);
  });
  document.querySelectorAll(".view").forEach((section) => {
    section.classList.toggle("active", section.id === `${view}-view`);
  });

  const titles = {
    dashboard: "Tableau de bord",
    planning: "Planning de revision",
    philosophie: "Philosophie",
    "physique-chimie": "Physique-chimie",
    mathematiques: "Mathematiques",
    progression: "Progression"
  };
  document.getElementById("view-title").textContent = titles[view] || "Revisions";
  refreshIcons();
}

function renderDashboard() {
  const stats = getStats();
  const next = state.sessions.find((session) => !isDone(session.id));
  const totalBlocks = state.sessions.length;
  const doneBlocks = stats.done;
  const doneHours = doneBlocks * state.schedule.blockHours;
  const percent = Math.round((doneBlocks / totalBlocks) * 100);

  document.getElementById("dashboard-content").innerHTML = `
    <div class="dashboard-grid">
      <div class="hero-panel">
        <div>
          <p class="eyebrow">Site de revision du bac pour Marine</p>
          <h3>Un parcours clair jusqu'au 14 juin, avec le fond au centre.</h3>
          <p>
            120 heures de revision structurees en 30 demi-journees : philosophie, physique-chimie
            et mathematiques par annales recentes. Chaque bloc a un objectif, un contenu et un livrable.
          </p>
        </div>
        <div>
          <div class="progress-bar" aria-label="Progression globale">
            <div class="progress-fill" style="width:${percent}%"></div>
          </div>
          <div class="stats-grid">
            ${statCard(doneBlocks, "blocs faits")}
            ${statCard(`${doneHours}h`, "heures validees")}
            ${statCard(`${totalBlocks - doneBlocks}`, "blocs restants")}
            ${statCard(`${percent}%`, "progression")}
          </div>
        </div>
      </div>

      <div class="progress-panel">
        <div class="section-title">
          <h3>Prochain bloc</h3>
          <span class="badge">4h</span>
        </div>
        ${next ? sessionSummary(next, true) : `<div class="empty-state">Tout est coche. Beau travail.</div>`}
      </div>
    </div>

    <div class="subject-grid" style="margin-top:18px">
      ${Object.entries(state.schedule.targets).map(([subject, target]) => subjectProgressCard(subject, target)).join("")}
    </div>

    <div class="progress-panel" style="margin-top:18px">
      <div class="section-title">
        <h3>Acces rapide</h3>
        <button class="ghost-button" type="button" data-view-jump="planning">
          <i data-lucide="calendar-days"></i><span>Voir le planning</span>
        </button>
      </div>
      <div class="content-grid">
        ${quickContentCard("philo-memorisation-active")}
        ${quickContentCard("pc-formules-pieges")}
        ${quickContentCard("math-annales")}
        ${quickContentCard("parcours-120h")}
      </div>
    </div>
  `;

  document.querySelectorAll("[data-view-jump]").forEach((button) => {
    button.addEventListener("click", () => setView(button.dataset.viewJump));
  });
  bindContentButtons();
}

function renderPlanning() {
  const container = document.getElementById("planning-content");
  const counts = countBySubject(state.sessions);

  container.innerHTML = `
    <div class="progress-panel" style="margin-bottom:16px">
      <div class="section-title">
        <h3>Calendrier strict : 15 jours, 30 blocs, 120h</h3>
        <span class="badge">23 mai - 14 juin 2026</span>
      </div>
      <div class="subject-grid">
        ${Object.entries(state.schedule.targets).map(([subject, target]) => `
          <div>
            <span class="subject-pill" data-subject="${subject}">${subjectLabel(subject)}</span>
            <p class="session-meta">${counts[subject] || 0}/${target.blocks} blocs, ${(counts[subject] || 0) * 4}/${target.hours}h</p>
          </div>
        `).join("")}
      </div>
    </div>
    <div class="day-list">
      ${state.schedule.days.map(renderDay).join("")}
    </div>
  `;

  bindSessionControls();
  bindContentButtons();
}

function renderDay(day) {
  const done = day.sessions.filter((session) => isDone(session.id)).length;
  return `
    <section class="day-section">
      <header class="day-header">
        <h3>${day.label}</h3>
        <span class="badge">${done}/${day.sessions.length} blocs faits</span>
      </header>
      <div class="session-grid">
        ${day.sessions.map(renderSessionCard).join("")}
      </div>
    </section>
  `;
}

function renderSessionCard(session) {
  const done = isDone(session.id);
  const note = getSessionValue(session.id, "note");
  const difficulty = getSessionValue(session.id, "difficulty");
  const content = state.itemsById.get(session.contentId);
  return `
    <article class="session-card" data-session="${session.id}">
      <div class="session-top">
        <div>
          <span class="subject-pill" data-subject="${session.subject}">${subjectLabel(session.subject)}</span>
          <p class="session-meta">${session.slot} · 4h</p>
          <h4>${session.title}</h4>
        </div>
        <button class="session-check ${done ? "done" : ""}" type="button" data-toggle-session="${session.id}" aria-label="Marquer comme fait">
          <i data-lucide="${done ? "check" : "circle"}"></i>
        </button>
      </div>
      <p class="session-goal"><strong>Objectif.</strong> ${session.goal}</p>
      <p class="session-deliverable"><strong>Livrable.</strong> ${session.deliverable}</p>
      <div class="session-controls">
        <select class="difficulty-select" data-difficulty="${session.id}" aria-label="Difficulte">
          <option value="" ${difficulty === "" ? "selected" : ""}>Difficulte</option>
          <option value="facile" ${difficulty === "facile" ? "selected" : ""}>Facile</option>
          <option value="moyen" ${difficulty === "moyen" ? "selected" : ""}>Moyen</option>
          <option value="difficile" ${difficulty === "difficile" ? "selected" : ""}>Difficile</option>
        </select>
        ${session.pdf ? `<a class="ghost-button" href="${session.pdf}" target="_blank" rel="noreferrer"><i data-lucide="file-text"></i><span>PDF</span></a>` : ""}
      </div>
      <textarea class="session-note" data-note="${session.id}" placeholder="Notes rapides pour Marine...">${escapeHtml(note)}</textarea>
      ${content ? `
        <button class="solid-button" type="button" data-open-content="${content.id}">
          <i data-lucide="book-open"></i><span>Ouvrir la fiche</span>
        </button>
      ` : ""}
    </article>
  `;
}

function renderSubjectView(subject, container) {
  const items = state.index.items.filter((item) => item.subject === subject);
  const intro = state.subjects[subject];
  container.innerHTML = `
    <div class="progress-panel" style="margin-bottom:16px">
      <div class="section-title">
        <h3>${intro.label}</h3>
        <span class="subject-pill" data-subject="${subject}">${intro.targetHours}h prevues</span>
      </div>
      <p class="session-meta">${intro.description}</p>
    </div>
    <div class="filters">
      ${filterButton("all", "Tout")}
      ${[...new Set(items.map((item) => item.type))].map((type) => filterButton(type, type)).join("")}
    </div>
    <div class="content-grid">
      ${items.map(contentCard).join("")}
    </div>
  `;

  bindFilters(container, subject);
  bindContentButtons();
}

function renderMaths() {
  const items = state.index.items.filter((item) => item.subject === "mathematiques");
  const intro = state.subjects.mathematiques;
  const pdfs = state.sources.items;
  document.getElementById("maths-content").innerHTML = `
    <div class="progress-panel" style="margin-bottom:16px">
      <div class="section-title">
        <h3>${intro.label}</h3>
        <span class="subject-pill" data-subject="mathematiques">${intro.targetHours}h prevues</span>
      </div>
      <p class="session-meta">${intro.description}</p>
    </div>

    <div class="pdf-grid" style="margin-bottom:18px">
      ${pdfs.map(pdfCard).join("")}
    </div>

    <div class="content-grid">
      ${items.map(contentCard).join("")}
    </div>
  `;

  bindContentButtons();
}

function renderProgression() {
  const stats = getStats();
  const bySubject = Object.keys(state.schedule.targets).map((subject) => {
    const total = state.sessions.filter((session) => session.subject === subject).length;
    const done = state.sessions.filter((session) => session.subject === subject && isDone(session.id)).length;
    const percent = total ? Math.round((done / total) * 100) : 0;
    return { subject, total, done, percent };
  });

  const difficult = state.sessions.filter((session) => getSessionValue(session.id, "difficulty") === "difficile");
  const notes = state.sessions.filter((session) => getSessionValue(session.id, "note").trim());

  document.getElementById("progression-content").innerHTML = `
    <div class="progress-grid">
      ${bySubject.map(({ subject, total, done, percent }) => `
        <div class="progress-panel">
          <div class="section-title">
            <h3>${subjectLabel(subject)}</h3>
            <span class="badge">${done}/${total}</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" data-subject="${subject}" style="width:${percent}%"></div>
          </div>
          <p class="session-meta">${done * 4}h validees sur ${total * 4}h.</p>
        </div>
      `).join("")}
    </div>

    <div class="progress-panel" style="margin-top:18px">
      <div class="section-title">
        <h3>Points a surveiller</h3>
        <span class="badge">${difficult.length} blocs difficiles</span>
      </div>
      ${difficult.length ? difficult.map((session) => sessionSummary(session, false)).join("") : `<div class="empty-state">Aucun bloc marque difficile pour l'instant.</div>`}
    </div>

    <div class="progress-panel" style="margin-top:18px">
      <div class="section-title">
        <h3>Notes de Marine</h3>
        <span class="badge">${notes.length} notes</span>
      </div>
      ${notes.length ? notes.map((session) => `
        <div class="content-card" style="margin-bottom:10px">
          <span class="subject-pill" data-subject="${session.subject}">${subjectLabel(session.subject)}</span>
          <h3>${session.title}</h3>
          <p>${escapeHtml(getSessionValue(session.id, "note"))}</p>
        </div>
      `).join("") : `<div class="empty-state">Les notes rapides apparaitront ici.</div>`}
    </div>
  `;
}

function subjectProgressCard(subject, target) {
  const total = target.blocks;
  const done = state.sessions.filter((session) => session.subject === subject && isDone(session.id)).length;
  const percent = Math.round((done / total) * 100);
  return `
    <div class="stat-card">
      <span class="subject-pill" data-subject="${subject}">${subjectLabel(subject)}</span>
      <strong style="margin-top:12px">${done}/${total}</strong>
      <div class="progress-bar">
        <div class="progress-fill" data-subject="${subject}" style="width:${percent}%"></div>
      </div>
      <span>${done * 4}/${target.hours}h · objectif ${Math.round(target.ratio * 100)}%</span>
    </div>
  `;
}

function quickContentCard(id) {
  const item = state.itemsById.get(id);
  return item ? contentCard(item) : "";
}

function contentCard(item) {
  return `
    <article class="content-card" data-card-type="${item.type}">
      <div class="badge-row">
        <span class="subject-pill" data-subject="${item.subject}">${subjectLabel(item.subject)}</span>
        <span class="badge">${item.type}</span>
        <span class="badge">${item.duration_hours}h</span>
      </div>
      <h3>${item.title}</h3>
      <p>${(item.keywords || []).slice(0, 5).join(" · ")}</p>
      <button class="solid-button" type="button" data-open-content="${item.id}">
        <i data-lucide="book-open"></i><span>Lire la fiche</span>
      </button>
    </article>
  `;
}

function pdfCard(item) {
  return `
    <article class="pdf-card">
      <div class="badge-row">
        <span class="subject-pill" data-subject="mathematiques">${item.session}</span>
        <span class="badge">${item.centre}</span>
        <span class="badge">${item.jour}</span>
      </div>
      <h3>${item.centre} ${item.jour}</h3>
      <p>${item.file}</p>
      <div class="badge-row">
        <a class="solid-button" href="annales-maths/${item.file}" target="_blank" rel="noreferrer">
          <i data-lucide="file-text"></i><span>Ouvrir le PDF</span>
        </a>
        <a class="ghost-button" href="${item.source_pdf}" target="_blank" rel="noreferrer">
          <i data-lucide="external-link"></i><span>Source</span>
        </a>
      </div>
    </article>
  `;
}

function filterButton(value, label) {
  return `<button class="filter-button ${value === "all" ? "active" : ""}" data-filter="${value}" type="button">${label}</button>`;
}

function bindFilters(container) {
  container.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      container.querySelectorAll("[data-filter]").forEach((el) => el.classList.toggle("active", el === button));
      container.querySelectorAll("[data-card-type]").forEach((card) => {
        card.style.display = filter === "all" || card.dataset.cardType === filter ? "" : "none";
      });
    });
  });
}

function bindSessionControls() {
  document.querySelectorAll("[data-toggle-session]").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.toggleSession;
      setSessionValue(id, "done", isDone(id) ? "" : "1");
      renderAll();
    });
  });

  document.querySelectorAll("[data-difficulty]").forEach((select) => {
    select.addEventListener("change", () => setSessionValue(select.dataset.difficulty, "difficulty", select.value));
  });

  document.querySelectorAll("[data-note]").forEach((textarea) => {
    textarea.addEventListener("input", () => setSessionValue(textarea.dataset.note, "note", textarea.value));
  });
}

function bindContentButtons() {
  document.querySelectorAll("[data-open-content]").forEach((button) => {
    button.addEventListener("click", () => openContent(button.dataset.openContent));
  });
}

async function openContent(id) {
  const item = state.itemsById.get(id);
  if (!item) return;

  const dialog = document.getElementById("reader-dialog");
  document.getElementById("reader-title").textContent = item.title;
  document.getElementById("reader-subtitle").textContent = `${subjectLabel(item.subject)} · ${item.type}`;
  document.getElementById("reader-body").innerHTML = `<div class="empty-state">Chargement de la fiche...</div>`;
  dialog.showModal();
  refreshIcons();

  const response = await fetch(`contenu/${item.path}`);
  if (!response.ok) {
    document.getElementById("reader-body").innerHTML = `<div class="empty-state">Fiche introuvable.</div>`;
    return;
  }

  const raw = await response.text();
  const markdown = stripFrontmatter(raw);
  const html = window.marked ? marked.parse(markdown) : `<pre>${escapeHtml(markdown)}</pre>`;
  const body = document.getElementById("reader-body");
  body.innerHTML = html;
  enhanceMermaid(body);
  await typesetMath(body);
  refreshIcons();
}

function enhanceMermaid(root) {
  root.querySelectorAll("pre code.language-mermaid").forEach((code) => {
    const wrapper = document.createElement("div");
    wrapper.className = "mermaid";
    wrapper.textContent = code.textContent;
    code.closest("pre").replaceWith(wrapper);
  });

  if (window.mermaid) {
    mermaid.run({ nodes: root.querySelectorAll(".mermaid") }).catch(() => {});
  }
}

async function typesetMath(root) {
  if (window.MathJax?.typesetPromise) {
    await MathJax.typesetPromise([root]).catch(() => {});
  }
}

function flattenSessions(days) {
  return days.flatMap((day) => day.sessions.map((session) => ({ ...session, date: day.date, dateLabel: day.label })));
}

function getStats() {
  const done = state.sessions.filter((session) => isDone(session.id)).length;
  return { done };
}

function countBySubject(sessions) {
  return sessions.reduce((acc, session) => {
    acc[session.subject] = (acc[session.subject] || 0) + 1;
    return acc;
  }, {});
}

function sessionSummary(session, showButton) {
  return `
    <article class="content-card" style="margin-bottom:10px">
      <div class="badge-row">
        <span class="subject-pill" data-subject="${session.subject}">${subjectLabel(session.subject)}</span>
        <span class="badge">${session.dateLabel}</span>
        <span class="badge">${session.slot}</span>
      </div>
      <h3>${session.title}</h3>
      <p>${session.goal}</p>
      ${showButton ? `<button class="solid-button" type="button" data-open-content="${session.contentId}"><i data-lucide="book-open"></i><span>Ouvrir</span></button>` : ""}
    </article>
  `;
}

function statCard(value, label) {
  return `<div class="stat-card"><strong>${value}</strong><span>${label}</span></div>`;
}

function subjectLabel(subject) {
  return state.subjects?.[subject]?.shortLabel || state.subjects?.[subject]?.label || subject;
}

function isDone(id) {
  return getSessionValue(id, "done") === "1";
}

function storageKey(id, field) {
  return `${STORAGE_PREFIX}:${id}:${field}`;
}

function getSessionValue(id, field) {
  return localStorage.getItem(storageKey(id, field)) || "";
}

function setSessionValue(id, field, value) {
  if (value) localStorage.setItem(storageKey(id, field), value);
  else localStorage.removeItem(storageKey(id, field));
}

function stripFrontmatter(text) {
  return text.replace(/^---[\s\S]*?---\s*/, "");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function refreshIcons() {
  if (window.lucide) lucide.createIcons();
}
