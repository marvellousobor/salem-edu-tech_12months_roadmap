// ============================================================
// Salem EduTech — Roadmap Calendar app logic
// ============================================================

const els = {
  rail: document.getElementById("ruler-rail"),
  chips: document.getElementById("chip-nav"),
  content: document.getElementById("month-content"),
  legend: document.getElementById("phase-legend"),
  team: document.getElementById("team-grid"),
  drawer: document.getElementById("drawer"),
  overlay: document.getElementById("drawer-overlay"),
  drawerClose: document.getElementById("drawer-close"),
  drawerEyebrow: document.getElementById("drawer-eyebrow"),
  drawerTitle: document.getElementById("drawer-title"),
  drawerMeta: document.getElementById("drawer-meta"),
  objectiveBox: document.getElementById("objective-box"),
  chatLog: document.getElementById("chat-log"),
  chatForm: document.getElementById("chat-form"),
  chatInput: document.getElementById("chat-input"),
  quickChips: document.getElementById("quick-chips"),
  fab: document.getElementById("fab"),
  fabLabel: document.getElementById("fab-label"),
};

let currentMonthInView = MONTHS[0];

// ---------------------------------------------------------------
// Render: phase legend
// ---------------------------------------------------------------
function renderLegend() {
  els.legend.innerHTML = PHASES.map(p => `
    <button data-scroll="phase-${p.id}"
      class="group flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs sm:text-sm text-[var(--chalk-dim)] hover:text-[var(--chalk)] hover:border-white/30 transition">
      <span class="h-2.5 w-2.5 rounded-full" style="background:${p.color}"></span>
      <span class="font-mono">${p.label}</span>
    </button>
  `).join("");

  els.legend.querySelectorAll("[data-scroll]").forEach(btn => {
    btn.addEventListener("click", () => {
      const phaseId = btn.dataset.scroll.replace("phase-", "");
      const firstMonth = PHASES.find(p => p.id === phaseId).months[0];
      document.getElementById(`month-${firstMonth}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

// ---------------------------------------------------------------
// Render: sticky chip nav (mobile + top bar)
// ---------------------------------------------------------------
function renderChipNav() {
  els.chips.innerHTML = MONTHS.map(month => `
    <button data-month="${month.m}"
      class="chip shrink-0 rounded-full px-3 py-1.5 text-xs font-mono border transition"
      style="border-color:${month.phase.color}66;">
      M${month.m}
    </button>
  `).join("");

  els.chips.querySelectorAll("[data-month]").forEach(btn => {
    btn.addEventListener("click", () => {
      const m = btn.dataset.month;
      document.getElementById(`month-${m}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

// ---------------------------------------------------------------
// Render: vertical ruler rail (desktop)
// ---------------------------------------------------------------
function renderRail() {
  els.rail.innerHTML = `
    <div class="relative pl-10">
      <div class="ruler-line"></div>
      <div class="flex flex-col gap-[calc((100vh-14rem)/12)]">
        ${MONTHS.map(month => `
          <button class="ruler-tick" data-month="${month.m}" style="color:${month.phase.color}">
            <span class="dot absolute -left-10 top-1/2 -translate-y-1/2" style="background:${month.phase.color}"></span>
            <span class="m-label font-mono text-xs block">M${month.m}</span>
          </button>
        `).join("")}
      </div>
    </div>
  `;

  els.rail.querySelectorAll("[data-month]").forEach(btn => {
    btn.addEventListener("click", () => {
      const m = btn.dataset.month;
      document.getElementById(`month-${m}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function setActiveMonth(m) {
  currentMonthInView = MONTHS.find(mo => mo.m === m) || currentMonthInView;

  els.rail.querySelectorAll(".ruler-tick").forEach(t => {
    t.classList.toggle("active", Number(t.dataset.month) === m);
  });
  els.chips.querySelectorAll(".chip").forEach(c => {
    const active = Number(c.dataset.month) === m;
    c.classList.toggle("active", active);
    c.style.background = active ? c.style.borderColor.replace("66", "22") : "transparent";
    c.style.color = active ? "var(--ink)" : "var(--ink-dim)";
    c.style.fontWeight = active ? "700" : "500";
  });
  if (els.fabLabel) {
    els.fabLabel.textContent = `Ask about Month ${m}`;
  }
}

// ---------------------------------------------------------------
// Render: team roster
// ---------------------------------------------------------------
function renderTeam() {
  els.team.innerHTML = TEAM.map(t => `
    <div class="rounded-xl border border-[var(--paper-line)] bg-white p-5">
      <p class="font-mono text-xs uppercase tracking-wide text-[var(--ink-dim)]">${t.role}</p>
      <h4 class="font-display text-xl mt-1 mb-3">${t.title}</h4>
      <ul class="space-y-1.5 text-sm text-[var(--ink-dim)]">
        ${t.duties.map(d => `<li class="flex gap-2"><span class="text-[var(--amber)]">·</span>${d}</li>`).join("")}
      </ul>
    </div>
  `).join("");
}

// ---------------------------------------------------------------
// Render: month sections + week cards
// ---------------------------------------------------------------
function renderMonths() {
  els.content.innerHTML = MONTHS.map(month => `
    <section id="month-${month.m}" data-phase="phase-${month.phase.id}" class="scroll-mt-24 py-10 border-b border-[var(--paper-line)] last:border-b-0">
      <div class="flex flex-wrap items-start justify-between gap-4 mb-6">
        <div class="flex gap-4 items-start">
          <div class="font-mono text-xs px-2.5 py-1 rounded-full border" style="color:${month.phase.color}; border-color:${month.phase.color}55; background:${month.phase.color}14;">
            ${month.phase.label}
          </div>
        </div>
        <button data-open-month="${month.m}"
          class="text-xs font-mono px-3 py-1.5 rounded-full border border-[var(--ink)]/15 hover:border-[var(--amber)] hover:text-[var(--amber)] transition">
          Monthly check-in →
        </button>
      </div>

      <button data-open-month="${month.m}" class="text-left group">
        <div class="flex items-baseline gap-3 flex-wrap">
          <span class="font-mono text-sm text-[var(--ink-dim)]">Month ${month.m}</span>
          <h3 class="font-display text-3xl sm:text-4xl group-hover:text-[var(--amber)] transition">${month.title}</h3>
        </div>
        <p class="font-mono text-xs text-[var(--ink-dim)] mt-1">${fmtRange(month.start, month.end)}</p>
      </button>

      <p class="max-w-2xl mt-3 text-[var(--ink-dim)]">${month.goal}</p>

      <div class="mt-3 inline-flex items-start gap-2 max-w-2xl rounded-lg bg-[var(--amber)]/10 border border-[var(--amber)]/30 px-3 py-2">
        <span class="font-hand text-lg leading-none mt-0.5" style="color:${month.phase.color}">target →</span>
        <span class="text-sm">${month.target}</span>
      </div>

      <div class="grid sm:grid-cols-2 gap-4 mt-6">
        ${month.weeks.map(week => `
          <button data-open-week="${month.m}:${week.w}"
            class="week-card text-left rounded-xl border border-[var(--paper-line)] bg-white p-5 relative overflow-hidden">
            <span class="absolute top-0 left-0 h-full w-1" style="background:${month.phase.color}"></span>
            <div class="flex items-center justify-between mb-2">
              <span class="font-mono text-xs text-[var(--ink-dim)]">Week ${week.w} · ${fmtRange(week.start, week.end)}</span>
            </div>
            <h4 class="font-display text-lg mb-1.5">${week.focus}</h4>
            <p class="text-sm text-[var(--ink-dim)] line-clamp-2">${week.deliverable}</p>
            <span class="inline-flex items-center gap-1 mt-3 text-xs font-mono text-[var(--amber)]">
              Ask the assistant →
            </span>
          </button>
        `).join("")}
      </div>
    </section>
  `).join("");

  // Week + month click handlers
  els.content.querySelectorAll("[data-open-week]").forEach(btn => {
    btn.addEventListener("click", () => {
      const [m, w] = btn.dataset.openWeek.split(":").map(Number);
      const month = MONTHS.find(mo => mo.m === m);
      const week = month.weeks.find(wk => wk.w === w);
      openDrawer({ type: "week", month, week });
    });
  });
  els.content.querySelectorAll("[data-open-month]").forEach(btn => {
    btn.addEventListener("click", () => {
      const m = Number(btn.dataset.openMonth);
      const month = MONTHS.find(mo => mo.m === m);
      openDrawer({ type: "month", month });
    });
  });
}

// ---------------------------------------------------------------
// Scroll spy — highlight the month currently in view
// ---------------------------------------------------------------
function initScrollSpy() {
  const sections = MONTHS.map(m => document.getElementById(`month-${m.m}`));
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const m = Number(entry.target.id.replace("month-", ""));
        setActiveMonth(m);
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });

  sections.forEach(s => s && observer.observe(s));
}

// ---------------------------------------------------------------
// Drawer + Chat
// ---------------------------------------------------------------
const QUICK_PROMPTS = {
  week: [
    "Give me a 3-day action plan",
    "What could block us this week?",
    "Who on the team should own this?",
  ],
  month: [
    "Break this month into weekly priorities",
    "What's the biggest risk this month?",
    "What should we report to the team?",
  ],
};

function openDrawer(ctx) {
  Chatbot.reset(ctx);
  els.chatLog.innerHTML = "";

  if (ctx.type === "week") {
    const { month, week } = ctx;
    els.drawerEyebrow.textContent = `Month ${month.m} · ${month.phase.label}`;
    els.drawerTitle.textContent = `Week ${week.w} — ${week.focus}`;
    els.drawerMeta.textContent = fmtRange(week.start, week.end);
    els.objectiveBox.innerHTML = `
      <p class="text-sm">${week.detail}</p>
      <p class="text-sm mt-2 font-mono text-[var(--ink-dim)]">Deliverable: <span class="text-[var(--ink)]">${week.deliverable}</span></p>
    `;
    renderQuickChips(QUICK_PROMPTS.week);
  } else {
    const { month } = ctx;
    els.drawerEyebrow.textContent = `${month.phase.label}`;
    els.drawerTitle.textContent = `Month ${month.m} — ${month.title}`;
    els.drawerMeta.textContent = fmtRange(month.start, month.end);
    els.objectiveBox.innerHTML = `
      <p class="text-sm">${month.goal}</p>
      <p class="text-sm mt-2 font-mono text-[var(--ink-dim)]">Target: <span class="text-[var(--ink)]">${month.target}</span></p>
    `;
    renderQuickChips(QUICK_PROMPTS.month);
  }

  appendBotBubble(`Ask me for a plan, risks to watch, or who should own what. Try a suggestion below, or type your own question.`);

  els.drawer.classList.add("open");
  els.overlay.classList.add("open");
  document.body.classList.add("overflow-hidden", "lg:overflow-auto");
  setTimeout(() => els.chatInput.focus(), 350);
}

function closeDrawer() {
  els.drawer.classList.remove("open");
  els.overlay.classList.remove("open");
  document.body.classList.remove("overflow-hidden");
}

function renderQuickChips(prompts) {
  els.quickChips.innerHTML = prompts.map(p => `
    <button type="button" class="quick-chip text-xs font-mono rounded-full border border-[var(--paper-line)] px-3 py-1.5 hover:border-[var(--amber)] hover:text-[var(--amber)] transition">${p}</button>
  `).join("");
  els.quickChips.querySelectorAll(".quick-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      els.chatInput.value = chip.textContent;
      els.chatForm.requestSubmit();
    });
  });
}

function appendUserBubble(text) {
  const div = document.createElement("div");
  div.className = "bubble-user rounded-2xl rounded-br-sm px-4 py-2.5 text-sm max-w-[85%] ml-auto";
  div.textContent = text;
  els.chatLog.appendChild(div);
  scrollChatToBottom();
}

function appendBotBubble(text) {
  const div = document.createElement("div");
  div.className = "bubble-bot rounded-2xl rounded-bl-sm px-4 py-2.5 text-sm max-w-[85%] whitespace-pre-wrap";
  div.textContent = text;
  els.chatLog.appendChild(div);
  scrollChatToBottom();
  return div;
}

function appendErrorBubble(text) {
  const div = document.createElement("div");
  div.className = "bubble-error rounded-2xl rounded-bl-sm px-4 py-2.5 text-sm max-w-[85%]";
  div.textContent = text;
  els.chatLog.appendChild(div);
  scrollChatToBottom();
}

function appendTypingIndicator() {
  const div = document.createElement("div");
  div.className = "bubble-bot rounded-2xl rounded-bl-sm px-4 py-3 max-w-[60%] flex gap-1";
  div.id = "typing-indicator";
  div.innerHTML = `
    <span class="typing-dot h-1.5 w-1.5 rounded-full bg-current"></span>
    <span class="typing-dot h-1.5 w-1.5 rounded-full bg-current"></span>
    <span class="typing-dot h-1.5 w-1.5 rounded-full bg-current"></span>
  `;
  els.chatLog.appendChild(div);
  scrollChatToBottom();
}

function removeTypingIndicator() {
  document.getElementById("typing-indicator")?.remove();
}

function scrollChatToBottom() {
  els.chatLog.scrollTop = els.chatLog.scrollHeight;
}

function initDrawerEvents() {
  els.drawerClose.addEventListener("click", closeDrawer);
  els.overlay.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDrawer();
  });

  els.chatForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const text = els.chatInput.value.trim();
    if (!text || Chatbot.isBusy()) return;
    els.chatInput.value = "";
    appendUserBubble(text);
    appendTypingIndicator();

    await Chatbot.send(text, {
      onDone: (reply) => {
        removeTypingIndicator();
        appendBotBubble(reply);
      },
      onError: (msg) => {
        removeTypingIndicator();
        appendErrorBubble(msg);
      },
    });
  });

  els.fab.addEventListener("click", () => {
    openDrawer({ type: "month", month: currentMonthInView });
  });
}

// ---------------------------------------------------------------
// Boot
// ---------------------------------------------------------------
function init() {
  renderLegend();
  renderChipNav();
  renderRail();
  renderTeam();
  renderMonths();
  initScrollSpy();
  initDrawerEvents();
  setActiveMonth(1);

  document.getElementById("year-start").textContent = fmtDate(ROADMAP_START);
  const lastMonth = MONTHS[MONTHS.length - 1];
  document.getElementById("year-end").textContent = fmtDate(lastMonth.end);
}

document.addEventListener("DOMContentLoaded", init);
