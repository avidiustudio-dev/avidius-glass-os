/* =========================================================
   AVIDIUS Glass OS — Interactive Views & Spring Animations
   Mirrors the exact Smart Home Glass UI video interactions
   mapped to AVIDIUS Wedding Editing Workspace modules.
   ========================================================= */

const state = {
  tab: "slideshow",
  editMode: "Cut",
  exportOn: true,
  portalOn: true,
  selectedZone: "main",
  zoneMode: "Cut",
  projView: "map",
  accSubTab: "transactions",
  accMethod: "All",
  deliverProgress: 75,
  featuredLive: true,
  showcaseSwitches: {
    "4K Master": true,
    "B&W Grade": true,
    "Password Lock": false,
    "Synced Music": true,
  },
  autoPlay: false,
  autoTimer: null,
  activeProjectId: "p1",
  projects: [
    { id: "p1", name: "Sharma & Verma", sub: "3 deliverables · 2 editors", due: "Dec 24", done: 24, total: 32 },
    { id: "p2", name: "Royal Udaipur", sub: "Highlight + Teaser · 1 editor", due: "Dec 28", done: 14, total: 20 },
  ],
  invoices: [
    { id: "i1", client: "Sharma & Verma", desc: "Highlight + Full Film", amount: 85000, status: "paid" },
    { id: "i2", client: "Royal Udaipur", desc: "Destination Teaser", amount: 64000, status: "due" },
    { id: "i3", client: "Patel Wedding", desc: "Sangeet & Reels", amount: 52000, status: "paid" },
    { id: "i4", client: "Rohan (Editor Fee)", desc: "Project #AV-204", amount: 18500, status: "payout" },
    { id: "i5", client: "Mehta Studio", desc: "Pre-wedding Film", amount: 42000, status: "paid" },
  ],
  activeEditorId: "e1",
  editors: [
    {
      id: "e1",
      name: "Rohan Kulkarni",
      initials: "RK",
      role: "Senior Film Editor · DaVinci & Premiere",
      status: "Cutting",
      onTime: 96,
      earned: 68500,
      paid: 50000,
      tasks: [
        { id: "t1", title: "Sharma & Verma · Full Film", due: "Dec 24", done: false },
        { id: "t2", title: "Patel Wedding · Sangeet Cut", due: "Dec 22", done: true },
        { id: "t3", title: "Mehta Haldi · Teaser v2", due: "Dec 27", done: false },
      ],
    },
    {
      id: "e2",
      name: "Ananya Mishra",
      initials: "AM",
      role: "Colorist · Matte B&W Specialist",
      status: "Available",
      onTime: 99,
      earned: 54000,
      paid: 42000,
      tasks: [
        { id: "t4", title: "Royal Udaipur · Grade Pass", due: "Dec 23", done: true },
        { id: "t5", title: "Bridal Prep · Ivory LUT", due: "Dec 26", done: false },
      ],
    },
    {
      id: "e3",
      name: "Vikram Sen",
      initials: "VS",
      role: "Reels & Sound Designer",
      status: "Cutting",
      onTime: 92,
      earned: 41000,
      paid: 41000,
      tasks: [
        { id: "t6", title: "Party Teaser · 128 BPM Mix", due: "Dec 21", done: true },
        { id: "t7", title: "Mehta · 3 Vertical Reels", due: "Dec 28", done: false },
      ],
    },
  ],
};

/* Load local cache immediately */
try {
  const local = JSON.parse(localStorage.getItem("avidius_glass_state") || "null");
  if (local && typeof local === "object") {
    if (Array.isArray(local.projects) && local.projects.length) state.projects = local.projects;
    if (Array.isArray(local.invoices) && local.invoices.length) state.invoices = local.invoices;
    if (Array.isArray(local.editors) && local.editors.length) state.editors = local.editors;
    if (local.activeProjectId) state.activeProjectId = local.activeProjectId;
    if (local.activeEditorId) state.activeEditorId = local.activeEditorId;
    if (local.boTheme) state.boTheme = local.boTheme;
  }
} catch (_) {}

function saveLocal() {
  try {
    localStorage.setItem(
      "avidius_glass_state",
      JSON.stringify({
        projects: state.projects,
        invoices: state.invoices,
        editors: state.editors,
        activeProjectId: state.activeProjectId,
        activeEditorId: state.activeEditorId,
        boTheme: state.boTheme,
      })
    );
  } catch (_) {}
}

function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function fmtINR(n) {
  return "₹" + Number(n || 0).toLocaleString("en-IN");
}

function fmtLakhs(n) {
  return (Number(n || 0) / 100000).toFixed(2);
}

const TABS = ["overview", "projects", "showcase", "editors", "accounts", "slideshow"];

const ZONES = {
  main: {
    name: "Main Edit Suite",
    sub: "Sharma & Verma · Full Film",
    pct: 74,
    status: "Cutting highlights",
    editors: "2 active",
    revisions: "2 open",
    due: "Dec 24",
    fps: "24 fps",
    done: "3/4",
  },
  color: {
    name: "Color Grade Suite",
    sub: "Royal Udaipur · Matte B&W",
    pct: 62,
    status: "Grading reels",
    editors: "1 active",
    revisions: "1 open",
    due: "Dec 22",
    fps: "30 fps",
    done: "2/4",
  },
  sound: {
    name: "Sound & Music Mix",
    sub: "Patel Wedding · Sangeet",
    pct: 88,
    status: "Mastering audio",
    editors: "1 active",
    revisions: "0 open",
    due: "Dec 20",
    fps: "48 kHz",
    done: "4/4",
  },
  reels: {
    name: "Reels Pod",
    sub: "Mehta Haldi · 3 Vertical Cuts",
    pct: 54,
    status: "Syncing beats",
    editors: "2 active",
    revisions: "3 open",
    due: "Dec 27",
    fps: "60 fps",
    done: "1/3",
  },
  archive: {
    name: "Archive & Backup",
    sub: "RAID Vault · Cloud Sync",
    pct: 96,
    status: "SHA-256 verified",
    editors: "Auto",
    revisions: "0 open",
    due: "Daily IST",
    fps: "1.4 TB",
    done: "6/6",
  },
};

const ICONS = {
  sync: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/></svg>`,
  plus: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  search: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.2" y2="16.2"/></svg>`,
  check: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  arrowUpRight: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="8 7 17 7 17 16"/></svg>`,
  play: `<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" style="margin-right:6px;vertical-align:-1px"><polygon points="6 4 20 12 6 20 6 4"/></svg>`,
};

const viewContainer = document.getElementById("viewContainer");
const navSlider = document.getElementById("navSlider");
const toastEl = document.getElementById("toast");

let toastTimeout;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toastEl.classList.remove("show"), 2100);
}

/* Position the sliding cream pill behind active top nav tab */
function moveNavSlider() {
  const activeBtn = document.querySelector(`.nav-btn[data-tab="${state.tab}"]`);
  if (!activeBtn || !navSlider) return;
  const parentRect = activeBtn.parentElement.getBoundingClientRect();
  const rect = activeBtn.getBoundingClientRect();
  navSlider.style.width = `${rect.width}px`;
  navSlider.style.transform = `translateX(${rect.left - parentRect.left - 4}px)`;
}

/* Update active states across nav bar, left dock & bottom dots */
function syncChrome() {
  document.querySelectorAll(".nav-btn").forEach((b) => {
    const on = b.dataset.tab === state.tab;
    b.classList.toggle("active", on);
    b.setAttribute("aria-selected", on ? "true" : "false");
  });
  document.querySelectorAll(".dock-btn[data-dock]").forEach((b) => {
    b.classList.toggle("active", b.dataset.dock === state.tab);
  });
  document.querySelectorAll(".dot-ind").forEach((b) => {
    b.classList.toggle("active", b.dataset.dot === state.tab);
  });
  moveNavSlider();
}

/* Circular SVG arc helper */
function circleGauge(pct, size = 62, stroke = 4) {
  const r = (size - stroke * 2) / 2;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - pct / 100);
  return { r, c, offset };
}

const BO_THEMES = [
  { id: "golden", label: "Obsidian Champagne (#0B0C0E · #E4CFA0)", dot: "#0b0c0e", ring: "#e4cfa0" },
  { id: "lime", label: "Lime Ivory (#FAF8F3 · #CDF22B)", dot: "#faf8f3", ring: "#cdf22b" },
  { id: "coral", label: "Coral Teal (#F3EEE8 · #17645F · #FF6845)", dot: "#17645f", ring: "#ff6845" },
  { id: "botanical", label: "Botanical (#0F231E · #E4CFA0)", dot: "#0f231e", ring: "#e4cfa0" },
  { id: "burgundy", label: "Burgundy (#281219 · #ECC6BC)", dot: "#281219", ring: "#ecc6bc" },
  { id: "slate", label: "Slate (#162028 · #A6D4C4)", dot: "#162028", ring: "#a6d4c4" },
];

/* ---------------- VIEW 1: OVERVIEW (6 Switchable Editorial Themes) ---------------- */
function renderOverview() {
  const theme = state.boTheme || "golden";
  const ap = state.projects.find((p) => p.id === state.activeProjectId) || state.projects[0];
  const pct = ap.total > 0 ? Math.min(100, Math.round((ap.done / ap.total) * 100)) : 0;
  const heroBg = ap.photo
    ? `url('${ap.photo}')`
    : LXI_BACKDROPS[Math.max(0, state.projects.indexOf(ap)) % LXI_BACKDROPS.length] || LXI_BACKDROPS[0];
  const received = state.invoices
    .filter((i) => i.status === "paid")
    .reduce((s, i) => s + Number(i.amount || 0), 0);
  const dueSum = state.invoices
    .filter((i) => i.status === "due")
    .reduce((s, i) => s + Number(i.amount || 0), 0);
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const heights = [6,6,8,6,10,8,6,8,14,18,12,96];
  const dueInvoices = state.invoices.filter((i) => i.status === "due");
  const studios = window.AvidiusExtra?.studios || [
    { name: "AVIDIUS Studio", city: "Raipur", rateNote: "₹28,000 / Full Wedding" },
    { name: "Momment Innovator", city: "Raipur", rateNote: "₹35,000 / Highlight + Film" },
  ];
  const openRevs = (window.AvidiusExtra?.revisions || []).filter((r) => !r.resolved);

  return `
    <div class="bo-shell anim" data-theme="${theme}" style="--d:20ms">
      <div class="bo-subbar">
        <div class="bo-season-bar">
          <span class="bo-season-lbl">Wedding season</span>
          ${["All seasons", "2027–28", "2026–27", "2025–26"]
            .map((s, i) => `<button type="button" class="bo-pill ${i === 2 ? "active" : ""}" data-filter="${s}">${s}</button>`)
            .join("")}
        </div>
        <button type="button" class="bo-cta" id="newProjBtn">+ New project</button>
      </div>

      <div class="bo-grid">
        <div class="bo-left">
          <!-- Hero Matte B&W Story Card -->
          <div class="bo-hero">
            <div class="bo-hero-bg" style="background-image:${heroBg.startsWith("url") ? heroBg : "none"}"></div>
            <div class="bo-hero-scrim"></div>
            <div class="bo-hero-top">
              <div>
                <span class="bo-chip active">Active desk · ${state.projects.length} projects</span>
                <div class="bo-hero-filters">
                  ${["All", "Running", "Due soon", "Revision", "Delivered"]
                    .map((f, i) => `<button type="button" class="bo-chip ${i === 0 ? "active" : ""}" data-filter="${f}">${f}</button>`)
                    .join("")}
                </div>
              </div>
              <span class="bo-chip">Season 2026–27</span>
            </div>
            <div class="bo-hero-bot">
              <div>
                <div class="bo-hero-sub">AVIDIUS STUDIO</div>
                <h2>${esc(ap.name)}</h2>
              </div>
              <span class="bo-chip active">${pct >= 100 ? "Delivered" : "Running"}</span>
            </div>
          </div>

          <!-- Stories List + Active Detail -->
          <div class="bo-mid-split">
            <div class="bo-card">
              <div class="card-head">
                <strong style="font-size:12px;color:#e4cfa0;letter-spacing:0.05em">Stories</strong>
                <span style="font-size:11px;color:rgba(247,245,240,0.6)">${state.projects.length} shown</span>
              </div>
              <div class="bo-story-list">
                ${state.projects
                  .map((p) => {
                    const pp = p.total > 0 ? Math.min(100, Math.round((p.done / p.total) * 100)) : 0;
                    return `
                    <button type="button" class="bo-story-row ${p.id === ap.id ? "active" : ""}" data-pick-proj="${p.id}">
                      <div><strong>${p.name}</strong><small>Due ${p.due}</small></div>
                      <span class="bo-badge">${pp >= 100 ? "Delivered" : "Editing"}</span>
                    </button>`;
                  })
                  .join("")}
              </div>
            </div>

            <div class="bo-card">
              <div class="bo-detail-img" style="background-image:${heroBg.startsWith("url") ? heroBg : "none"}"></div>
              <strong style="font-family:var(--font-serif);font-size:18px;font-weight:500">${ap.name}</strong>
              <p style="margin:2px 0 8px;font-size:11px;color:rgba(247,245,240,0.65)">${ap.sub}</p>
              <div style="display:flex;justify-content:space-between;font-size:13px">
                <strong>${pct}%</strong>
                <span style="color:#e4cfa0">${fmtINR(dueSum)} due</span>
              </div>
              <div class="bo-prog-track"><div class="bo-prog-fill" style="width:${pct}%"></div></div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
                <select id="apStageSel" style="height:32px;font-size:11px;padding:0 8px;border-radius:999px;background:var(--bo-inner);color:var(--bo-ink);border:1px solid var(--bo-border)">
                  ${["Pending", "Editing", "Review", "Revision", "Delivered"]
                    .map((st) => `<option value="${st}" ${(ap.stage || "Editing") === st ? "selected" : ""}>${st}</option>`)
                    .join("")}
                </select>
                <button type="button" class="bo-cta" style="padding:6px 12px" id="copyUpdateBtn">Copy update</button>
                <button type="button" class="bo-chip" id="editProjBtn">Edit</button>
                <button type="button" class="bo-chip" id="delProjBtn">Delete</button>
                <button type="button" class="bo-chip" id="openSlideshowBtn">Open</button>
              </div>
            </div>
          </div>
        </div>

        <div class="bo-right">
          <div class="bo-card">
            <div class="card-head">
              <strong style="font-size:14px">Studio Overview</strong>
              <span style="font-size:11px;color:#e4cfa0">Live</span>
            </div>
            <div class="bo-kpi-grid">
              <div class="bo-kpi"><span>Received</span><strong>₹${fmtLakhs(received)}L</strong></div>
              <div class="bo-kpi"><span>Invoices</span><strong>${state.invoices.length}</strong></div>
              <div class="bo-kpi"><span>Projects</span><strong>${state.projects.length}</strong></div>
              <div class="bo-kpi"><span>Completion</span><strong>${pct}%</strong></div>
            </div>
          </div>

          <div class="bo-card">
            <div class="card-head">
              <div>
                <span style="font-size:11px;color:#e4cfa0">Active Project</span>
                <strong style="display:block;font-size:14px;margin-top:2px">${ap.name}</strong>
              </div>
              <strong style="font-size:13px;color:#e4cfa0">${pct}%</strong>
            </div>
            <div class="bo-steps">
              <div class="bo-step done"><i></i>Footage</div>
              <div class="bo-step ${pct >= 40 ? "done" : ""}"><i></i>Cut</div>
              <div class="bo-step ${pct >= 70 ? "done" : ""}"><i></i>Review</div>
              <div class="bo-step ${pct >= 100 ? "done" : ""}"><i></i>Done</div>
            </div>
          </div>

          <div class="bo-card" style="flex:1">
            <div class="card-head">
              <strong style="font-size:14px">Recent Activity</strong>
              <span style="font-size:11px;color:#e4cfa0">Accounts</span>
            </div>
            <div class="bo-act-list">
              ${state.invoices
                .slice(0, 4)
                .map(
                  (inv) => `
                <div class="bo-act">
                  <div><strong>${inv.status === "paid" ? "Received" : "Pending"} ${fmtINR(inv.amount)}</strong><small>${inv.client} · ${inv.desc}</small></div>
                  <span style="font-size:10px;color:rgba(247,245,240,0.58)">${inv.status === "paid" ? "Paid" : "Due"}</span>
                </div>`
                )
                .join("")}
            </div>
          </div>
        </div>
      </div>

      <!-- New Rearranged Desk Row 1: Project Reminders & Payment Reminders -->
      <div class="bo-desk-row">
        <div class="bo-card">
          <div class="card-head" style="margin-bottom:8px">
            <strong style="font-size:13px">Project Reminders</strong>
            <span class="bo-chip active">${state.projects.length} active · ${openRevs.length} rev</span>
          </div>
          <div class="bo-act-list" style="margin-top:0">
            ${state.projects
              .slice(0, 3)
              .map((p) => {
                const pp = p.total > 0 ? Math.min(100, Math.round((p.done / p.total) * 100)) : 0;
                return `<div class="bo-mini-row">
                  <div><strong>${esc(p.name)}</strong><small>Due ${esc(p.due)} · ${p.done}/${p.total} cuts (${pp}%)</small></div>
                  <button type="button" class="bo-mini-act" data-pick-proj="${p.id}">Focus</button>
                </div>`;
              })
              .join("")}
            ${openRevs
              .slice(0, 2)
              .map(
                (r) => `<div class="bo-mini-row">
                  <div><strong>Revision: ${esc(r.project)}</strong><small>${r.items.length} item(s) · Due ${esc(r.due)}</small></div>
                  <button type="button" class="bo-mini-act" data-open-suite="revisions">Open</button>
                </div>`
              )
              .join("")}
          </div>
        </div>

        <div class="bo-card">
          <div class="card-head" style="margin-bottom:8px">
            <strong style="font-size:13px">Payment Reminders</strong>
            <span class="bo-chip active">${fmtINR(dueSum)} due</span>
          </div>
          <div class="bo-act-list" style="margin-top:0">
            ${
              dueInvoices.length
                ? dueInvoices
                    .slice(0, 4)
                    .map(
                      (inv) => `<div class="bo-mini-row">
                        <div><strong>${esc(inv.client)}</strong><small>${esc(inv.desc)} · ${fmtINR(inv.amount)}</small></div>
                        <div style="display:flex;gap:5px">
                          <button type="button" class="bo-mini-act" data-inv-wa="${inv.id}">WA</button>
                          <button type="button" class="bo-mini-act" data-inv-pdf="${inv.id}">PDF</button>
                        </div>
                      </div>`
                    )
                    .join("")
                : `<div class="bo-mini-row"><span>All client payments settled.</span><strong>Paid</strong></div>`
            }
          </div>
        </div>
      </div>

      <!-- New Rearranged Desk Row 2: Partner Studios & Editors Roster -->
      <div class="bo-desk-row">
        <div class="bo-card">
          <div class="card-head" style="margin-bottom:8px">
            <strong style="font-size:13px">Studios</strong>
            <button type="button" class="bo-mini-act" data-open-suite="studios">Manage</button>
          </div>
          <div class="bo-act-list" style="margin-top:0">
            ${studios
              .slice(0, 4)
              .map(
                (st) => `<div class="bo-mini-row">
                  <div><strong>${esc(st.name)}</strong><small>${esc(st.city || "India")} · ${esc(st.rateNote || "")}</small></div>
                  <span class="bo-badge">Partner</span>
                </div>`
              )
              .join("")}
          </div>
        </div>

        <div class="bo-card">
          <div class="card-head" style="margin-bottom:8px">
            <strong style="font-size:13px">Editors</strong>
            <button type="button" class="bo-mini-act" data-goto-tab="editors">Portal</button>
          </div>
          <div class="bo-act-list" style="margin-top:0">
            ${state.editors
              .slice(0, 4)
              .map((ed) => {
                const doneCnt = ed.tasks.filter((t) => t.done).length;
                return `<div class="bo-mini-row">
                  <div style="display:flex;align-items:center;gap:10px">
                    <span class="bo-ed-avatar">${esc(ed.initials)}</span>
                    <div><strong>${esc(ed.name)}</strong><small>${doneCnt}/${ed.tasks.length} tasks · ${ed.onTime}% on-time</small></div>
                  </div>
                  <span class="bo-badge">${esc(ed.status)}</span>
                </div>`;
              })
              .join("")}
          </div>
        </div>
      </div>

      <div class="bo-bottom">
        <div class="bo-card">
          <strong style="font-size:14px">Deliverable Mix</strong>
          <div class="bo-donut-wrap">
            <div class="bo-donut">
              <div class="bo-donut-num"><strong>${state.projects.length}</strong><span>FILMS</span></div>
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;font-size:12px">
              <div><span style="color:#e4cfa0">●</span> Delivered <strong>60%</strong></div>
              <div><span style="color:#4cc38a">●</span> In Editing <strong>20%</strong></div>
              <div><span style="color:rgba(247,245,240,0.45)">●</span> Pending <strong>20%</strong></div>
            </div>
          </div>
        </div>

        <div class="bo-card">
          <div class="card-head">
            <div>
              <strong style="font-size:14px">Monthly Cashflow</strong>
              <span style="display:block;font-size:11px;color:rgba(247,245,240,0.6)">12-mo total · Dec highlighted</span>
            </div>
            <span class="bo-chip active">Dec · ₹75k</span>
          </div>
          <div class="bo-cf-bars">
            ${months
              .map(
                (m, i) => `
              <div class="bo-cf-col">
                <div class="bo-cf-track"><div class="bo-cf-fill ${i === 11 ? "gold" : ""}" style="height:${heights[i]}%"></div></div>
                <span>${m}</span>
              </div>`
              )
              .join("")}
          </div>
        </div>
      </div>
    </div>
  `;
}

/* ---------------- VIEW 2: PROJECTS (Rooms Floor Plan layout) ---------------- */
function renderProjects() {
  const z = ZONES[state.selectedZone];
  const d = circleGauge(z.pct, 148, 8);
  return `
    <section class="view-header anim" style="--d:40ms">
      <div>
        <h1 class="view-title">Projects<small>5 active suites · 18 deliverables · Pipeline View</small></h1>
      </div>
      <div class="kpi-strip">
        <div class="kpi-val"><span>On track</span><strong>12</strong></div>
        <div class="kpi-val"><span>In review</span><strong>04</strong></div>
        <div class="kpi-val"><span>Due soon</span><strong>03</strong></div>
      </div>
    </section>

    <div class="filter-row anim" style="--d:90ms">
      <div class="pills">
        ${[
          ["map", "Pipeline Map"],
          ["strips", "Strips"],
          ["cards", "Cards"],
          ["board", "Board (Kanban)"],
        ]
          .map(([id, lbl]) => `<button class="pill ${(state.projView || "map") === id ? "active" : ""}" data-pview="${id}">${lbl}</button>`)
          .join("")}
      </div>
      <div class="filter-actions">
        <button class="round-btn ghost" id="projSearchBtn" title="Search">${ICONS.search}</button>
        <button class="round-btn" id="projAddBtn" title="New Project">${ICONS.plus}</button>
      </div>
    </div>

    ${(() => {
      const pv = state.projView || "map";
      const stages = ["Pending", "Editing", "Review", "Revision", "Delivered"];
      if (pv === "board") {
        return `<div class="pj-board anim" style="--d:110ms">
          ${stages
            .map((st) => {
              const items = state.projects.filter((p) => (p.stage || "Editing") === st);
              return `<div class="pj-col">
                <div class="pj-col-head"><span>${st}</span><span class="chip">${items.length}</span></div>
                ${items
                  .map(
                    (p) => `<div class="pj-kcard">
                      <strong>${esc(p.name)}</strong>
                      <small>${esc(p.sub || "")} · Due ${esc(p.due)}</small>
                      <select data-pstage="${p.id}" style="height:28px;font-size:11px;border-radius:8px;background:rgba(255,255,255,0.06);color:var(--ink);border:1px solid rgba(255,255,255,0.12);padding:0 6px">
                        ${stages.map((s) => `<option value="${s}" ${(p.stage || "Editing") === s ? "selected" : ""}>${s}</option>`).join("")}
                      </select>
                    </div>`
                  )
                  .join("") || `<small style="color:var(--ink-dim);padding:6px">Empty</small>`}
              </div>`;
            })
            .join("")}
        </div>`;
      }
      if (pv === "strips") {
        return `<div class="pj-strips anim" style="--d:110ms">
          ${state.projects
            .map((p) => {
              const pp = p.total > 0 ? Math.min(100, Math.round((p.done / p.total) * 100)) : 0;
              return `<div class="pj-strip">
                <div><strong>${esc(p.name)}</strong><small style="display:block;color:var(--ink-dim)">${esc(p.sub || "")}</small></div>
                <span class="muted">Due ${esc(p.due)} · ${pp}%</span>
                <span class="chip">${esc(p.stage || "Editing")}</span>
                <select data-pstage="${p.id}" style="height:30px;font-size:11px;border-radius:999px;background:rgba(255,255,255,0.06);color:var(--ink);border:1px solid rgba(255,255,255,0.14);padding:0 10px">
                  ${stages.map((s) => `<option value="${s}" ${(p.stage || "Editing") === s ? "selected" : ""}>${s}</option>`).join("")}
                </select>
              </div>`;
            })
            .join("")}
        </div>`;
      }
      if (pv === "cards") {
        return `<div class="pj-cards-grid anim" style="--d:110ms">
          ${state.projects
            .map((p) => {
              const pp = p.total > 0 ? Math.min(100, Math.round((p.done / p.total) * 100)) : 0;
              return `<article class="card">
                <div class="card-head"><div><h3 class="card-title">${esc(p.name)}</h3><p class="card-sub">Due ${esc(p.due)}</p></div><span class="chip">${esc(p.stage || "Editing")}</span></div>
                <p style="font-size:12px;color:var(--ink-muted);margin:10px 0 6px">${esc(p.sub || "")}</p>
                <div class="bo-prog-track"><div class="bo-prog-fill" style="width:${pp}%"></div></div>
                <div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;color:var(--ink-dim)">
                  <span>${p.done}/${p.total} cuts (${pp}%)</span>
                  <button type="button" class="np-manual-btn" style="height:26px;padding:0 10px" data-pick-focus="${p.id}">Open</button>
                </div>
              </article>`;
            })
            .join("")}
        </div>`;
      }
      return "";
    })()}

    <div class="projects-grid" ${(state.projView || "map") !== "map" ? "hidden" : ""}>
      <article class="card floorplan-card anim" style="--d:140ms">
        <div class="card-head">
          <div>
            <h2 class="card-title">Studio pipeline map</h2>
            <p class="card-sub">Click any zone to inspect active edit &amp; deliverables</p>
          </div>
          <div class="map-legend">
            <span><i class="l-dot"></i>Active editor</span>
            <span class="chip">Live Sync</span>
          </div>
        </div>

        <div class="floor-map">
          <button class="zone ${state.selectedZone === "main" ? "active" : ""}" data-zone="main">
            <span class="glow" style="left:16%;top:32%"></span>
            <span class="glow-dot" style="left:32%;top:54%"></span>
            <span class="glow" style="right:6%;bottom:6%"></span>
            <span class="glow-dot" style="right:20%;bottom:24%"></span>
            <div class="zone-top"><strong>Main Edit Suite</strong><span class="z-val">74%</span></div>
            <div class="zone-foot">Sharma &amp; Verma · 2 editors</div>
          </button>

          <button class="zone ${state.selectedZone === "color" ? "active" : ""}" data-zone="color">
            <span class="glow" style="right:14%;top:28%"></span>
            <span class="glow-dot" style="right:30%;top:48%"></span>
            <div class="zone-top"><strong>Color Grade</strong><span class="z-val">62%</span></div>
            <div class="zone-foot">Royal Udaipur · Matte B&amp;W</div>
          </button>

          <div class="zone-split">
            <button class="zone ${state.selectedZone === "sound" ? "active" : ""}" data-zone="sound">
              <span class="glow-dot" style="right:22%;top:26%"></span>
              <div class="zone-top"><strong>Sound Mix</strong><span class="z-val">88%</span></div>
              <div class="zone-foot">Sangeet · 48 kHz master</div>
            </button>
            <button class="zone ${state.selectedZone === "reels" ? "active" : ""}" data-zone="reels">
              <span class="glow-dot" style="right:22%;top:26%"></span>
              <div class="zone-top"><strong>Reels Pod</strong><span class="z-val">54%</span></div>
              <div class="zone-foot">Mehta · 3 vertical cuts</div>
            </button>
          </div>

          <button class="zone ${state.selectedZone === "archive" ? "active" : ""}" data-zone="archive">
            <span class="glow" style="left:35%;top:10%"></span>
            <span class="glow-dot" style="right:18%;top:32%"></span>
            <div class="zone-top"><strong>Archive Vault</strong><span class="z-val">96%</span></div>
            <div class="zone-foot">SHA-256 cloud backup verified · 1.4 TB</div>
          </button>
        </div>
      </article>

      <div class="projects-right">
        <article class="card dial-card anim" style="--d:190ms">
          <div class="radial-dial">
            <svg viewBox="0 0 148 148">
              <circle class="d-track" cx="74" cy="74" r="${d.r}" fill="none" stroke-width="8"/>
              <circle class="d-arc" cx="74" cy="74" r="${d.r}" fill="none" stroke-width="8"
                stroke-dasharray="${d.c}" stroke-dashoffset="${d.c}" data-target-offset="${d.offset}"/>
            </svg>
            <div class="dial-center">
              <strong>${z.pct}%</strong>
              <span>${z.status}</span>
            </div>
          </div>
          <div class="dial-meta">
            <div>
              <h2 class="card-title">${z.name}</h2>
              <p class="card-sub">${z.sub}</p>
            </div>
            <div class="mode-grid" style="margin-bottom:4px">
              ${["Cut", "Grade", "Mix", "Auto"]
                .map((m) => `<button class="mode-btn ${state.zoneMode === m ? "active" : ""}" data-zmode="${m}">${m}</button>`)
                .join("")}
            </div>
            <div class="dial-stats">
              <div><span>Team</span><strong>${z.editors}</strong></div>
              <div><span>Revisions</span><strong>${z.revisions}</strong></div>
              <div><span>Deadline</span><strong>${z.due}</strong></div>
              <div><span>Spec</span><strong>${z.fps}</strong></div>
            </div>
          </div>
        </article>

        <div class="projects-right-bottom">
          <article class="card cream anim" style="--d:240ms">
            <div class="card-head">
              <div>
                <h3 class="card-title">Deliverables</h3>
                <p class="card-sub">${z.done} completed</p>
              </div>
              <span class="card-icon">${ICONS.check}</span>
            </div>
            <div style="margin-top:24px">
              <div class="cream-big" style="font-size:36px" id="delivVal">${state.deliverProgress}<em>%</em></div>
              <input class="cream-slider" id="delivSlider" type="range" min="0" max="100" value="${state.deliverProgress}" />
            </div>
          </article>

          <article class="card anim" style="--d:180ms">
            <div class="card-head">
              <div>
                <h3 class="card-title">Edit velocity</h3>
                <p class="card-sub">Today · frames/hr</p>
              </div>
              <strong style="font-size:15px;font-weight:500">284 <span style="font-size:11px;color:#4cc38a">+18% vs yesterday</span></strong>
            </div>
            <svg class="spark-svg" viewBox="0 0 220 84" preserveAspectRatio="none">
              <path class="spark-line" d="M4,66 C28,58 46,62 68,48 C92,33 112,50 138,32 C164,16 186,28 216,10" />
            </svg>
          </article>
        </div>
      </div>
    </div>
  `;
}

/* ---------------- VIEW 3: SHOWCASE (Scenes Grid layout) ---------------- */
function renderShowcase() {
  const fg = circleGauge(75, 48, 4);
  return `
    <section class="view-header anim" style="--d:40ms">
      <div>
        <h1 class="view-title">Showcase<small>Editorial Lookbook · Fullscreen Cinema Galleries</small></h1>
      </div>
      <div class="kpi-strip">
        <div class="kpi-val"><span>Published</span><strong>6</strong></div>
        <div class="kpi-val"><span>Client views</span><strong>1.8<em>k</em></strong></div>
        <div class="kpi-val"><span>Approved</span><strong>5<em>/6</em></strong></div>
      </div>
    </section>

    <div class="filter-row anim" style="--d:90ms">
      <div class="pills">
        ${["All", "Featured", "Highlight", "Teaser", "Full Film", "B&W"]
          .map((p, i) => `<button class="pill ${i === 1 ? "active" : ""}" data-filter="${p}">${p}</button>`)
          .join("")}
      </div>
      <div class="filter-actions">
        <button class="round-btn ghost" id="openSlideshowBtn" title="Fullscreen Running Projects Slideshow">${ICONS.arrowUpRight}</button>
        <button class="round-btn" title="Add">${ICONS.plus}</button>
      </div>
    </div>

    <div class="scenes-grid">
      <!-- Featured Cream Card (mirrors Movie night) -->
      <article class="card cream featured-scene anim" style="--d:140ms">
        <div class="card-head">
          <div>
            <h2 class="card-title" style="font-family:var(--font-serif);font-size:20px">Royal Udaipur</h2>
            <p class="card-sub">Highlight Film · Cinema Edition</p>
          </div>
          <span class="run-badge">${state.featuredLive ? "Live" : "Paused"}</span>
        </div>

        <div>
          <p class="card-sub" style="margin-bottom:4px">Matte silver-gelatin B&amp;W</p>
          <div class="scene-big-num">20<span>% sepia warm</span></div>
        </div>

        <div class="scene-list">
          ${Object.entries(state.showcaseSwitches)
            .map(
              ([k, v]) => `
              <div class="scene-row">
                <span>${k}</span>
                <button class="s-pill ${v ? "" : "off"}" data-sw="${k}">${v ? "On" : "Off"}</button>
              </div>`
            )
            .join("")}
        </div>

        <div class="scene-btns">
          <button class="btn-dark" id="toggleFeaturedBtn">${state.featuredLive ? `${ICONS.play}Preview film` : "Publish live"}</button>
          <button class="btn-outline" id="editSceneBtn">Edit</button>
        </div>
      </article>

      <!-- 2x3 Dark Glass Tiles Grid -->
      <div class="tiles-grid">
        <article class="card scene-tile anim" style="--d:80ms">
          <div class="card-head">
            <div><h3 class="card-title">Haldi Edit</h3><p class="card-sub">Scheduled · 22:00</p></div>
            <button class="tile-run" data-tile="Haldi Edit">Open</button>
          </div>
          <p class="tile-meta">Color pass · 140 clips selected</p>
          <div class="tile-val">22<span style="font-size:13px;color:var(--ink-muted)"> min</span></div>
        </article>

        <article class="card scene-tile anim" style="--d:110ms">
          <div class="card-head">
            <div><h3 class="card-title">Sangeet Cut</h3><p class="card-sub">Active timeline</p></div>
            <button class="tile-run" data-tile="Sangeet Cut">Play</button>
          </div>
          <div style="display:flex;align-items:center;gap:12px">
            <div class="mini-gauge" style="width:48px;height:48px">
              <svg viewBox="0 0 48 48" style="width:48px;height:48px">
                <circle class="g-track" cx="24" cy="24" r="${fg.r}" fill="none" stroke-width="4"/>
                <circle class="g-arc" cx="24" cy="24" r="${fg.r}" fill="none" stroke-width="4"
                  stroke-dasharray="${fg.c}" stroke-dashoffset="${fg.c}" data-target-offset="${fg.offset}"/>
              </svg>
              <span style="font-size:11px">75%</span>
            </div>
            <div class="tile-val">45<span style="font-size:13px;color:var(--ink-muted)">m</span></div>
          </div>
        </article>

        <article class="card scene-tile anim" style="--d:140ms">
          <div class="card-head">
            <div><h3 class="card-title">Bridal Prep</h3><p class="card-sub">Morning slot</p></div>
            <button class="tile-run" data-tile="Bridal Prep">Preview</button>
          </div>
          <p class="tile-meta">Soft ivory grade · Ready</p>
          <div class="tile-val">06:40</div>
        </article>

        <article class="card scene-tile anim" style="--d:170ms">
          <div class="card-head">
            <div><h3 class="card-title">Party Teaser</h3><p class="card-sub">Beat sync · 128 BPM</p></div>
            <button class="tile-run" data-tile="Party Teaser">Mix</button>
          </div>
          <div class="eq-bars" aria-hidden="true">
            <span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>
          </div>
        </article>

        <article class="card scene-tile anim" style="--d:200ms">
          <div class="card-head">
            <div><h3 class="card-title">Archive Pack</h3><p class="card-sub">WebP + Proxy</p></div>
            <button class="tile-run" data-tile="Archive Pack">Pack</button>
          </div>
          <p class="tile-meta">4K backup lossless proxy</p>
          <div class="tile-val">-32<span style="font-size:13px;color:var(--ink-muted)">% size</span></div>
        </article>

        <article class="card scene-tile anim" style="--d:230ms">
          <div class="card-head">
            <div><h3 class="card-title">Color Grade</h3><p class="card-sub">LUT Intensity</p></div>
            <button class="tile-run" data-tile="Color Grade">Grade</button>
          </div>
          <p class="tile-meta">Silver-gelatin preset</p>
          <div class="tile-val">60<span style="font-size:13px;color:var(--ink-muted)">%</span></div>
        </article>
      </div>
    </div>
  `;
}

/* ---------------- VIEW 4: EDITORS PORTAL (Cutout #f6f6f4 Stage) ---------------- */
function renderEditors() {
  const ed = state.editors.find((e) => e.id === state.activeEditorId) || state.editors[0];
  const pending = Math.max(0, Number(ed.earned || 0) - Number(ed.paid || 0));
  const doneCount = ed.tasks.filter((t) => t.done).length;

  return `
    <section class="view-header anim" style="--d:20ms">
      <div>
        <h1 class="view-title">Editors<small>Editorial cutout stage · Role-isolated workspace</small></h1>
      </div>
      <div class="kpi-strip">
        <div class="kpi-val"><span>Roster</span><strong>${state.editors.length}</strong></div>
        <div class="kpi-val"><span>Assigned</span><strong>${ed.tasks.length}</strong></div>
        <div class="kpi-val"><span>On-time</span><strong>${ed.onTime}<em>%</em></strong></div>
      </div>
    </section>

    <div class="filter-row anim" style="--d:60ms">
      <div class="pills">
        ${state.editors
          .map(
            (e) =>
              `<button class="pill ${e.id === ed.id ? "active" : ""}" data-editor-id="${e.id}">${e.name}</button>`
          )
          .join("")}
      </div>
      <div class="filter-actions">
        <button class="round-btn" id="newEditorBtn" title="Add Editor">${ICONS.plus}</button>
      </div>
    </div>

    <section class="em-stage anim" style="--d:100ms">
      <aside class="em-profile">
        <div>
          <div class="em-portrait">
            <span class="em-avail ${ed.status === "Cutting" ? "busy" : ""}">${ed.status}</span>
            ${ed.initials}
          </div>
          <div style="margin-top:16px">
            <h2 class="em-name">${ed.name}</h2>
            <p class="em-role">${ed.role}</p>
          </div>
        </div>
        <div class="em-kpis">
          <div><span>Completed</span><strong>${doneCount}/${ed.tasks.length}</strong></div>
          <div><span>Reliability</span><strong>${ed.onTime}%</strong></div>
        </div>
      </aside>

      <div class="em-main">
        <div class="em-fee-grid">
          <div class="em-fee-card">
            <span>Total earned</span>
            <strong>${fmtINR(ed.earned)}</strong>
          </div>
          <div class="em-fee-card">
            <span>Paid so far</span>
            <strong>${fmtINR(ed.paid)}</strong>
          </div>
          <div class="em-fee-card highlight" style="display:flex;align-items:center;justify-content:space-between;gap:10px">
            <div>
              <span>Balance due</span>
              <strong>${fmtINR(pending)}</strong>
            </div>
            <button type="button" class="bo-cta" style="padding:7px 12px" id="edRecordPayBtn">Record pay</button>
          </div>
        </div>

        <div class="em-task-list">
          ${ed.tasks
            .map(
              (t) => `
            <div class="em-task">
              <strong>${t.title}</strong>
              <span class="muted">Due ${t.due}</span>
              <button type="button" class="em-task-btn ${t.done ? "done" : ""}" data-task-id="${t.id}">
                ${t.done ? "Completed" : "Mark done"}
              </button>
            </div>`
            )
            .join("")}
        </div>

        <div class="em-isolation">
          <span>Role separation active: only this editor's assigned projects and fee balance are shown.</span>
          <strong style="white-space:nowrap">Zero financial leaks</strong>
        </div>
      </div>
    </section>
  `;
}

/* ---------------- VIEW 5: ACCOUNTS (Bonus matching tab) ---------------- */
function renderAccounts() {
  const received = state.invoices
    .filter((i) => i.status === "paid")
    .reduce((s, i) => s + Number(i.amount || 0), 0);
  const dueItems = state.invoices.filter((i) => i.status === "due");
  const pending = dueItems.reduce((s, i) => s + Number(i.amount || 0), 0);

  return `
    <section class="view-header anim" style="--d:40ms">
      <div>
        <h1 class="view-title">Accounts<small>Invoices, Studio Dues &amp; Editor Payouts</small></h1>
      </div>
      <div class="kpi-strip">
        <div class="kpi-val"><span>Received</span><strong>₹${fmtLakhs(received)}<em>L</em></strong></div>
        <div class="kpi-val"><span>Pending</span><strong>₹${fmtLakhs(pending)}<em>L</em></strong></div>
        <div class="kpi-val"><span>Margin</span><strong>64<em>%</em></strong></div>
      </div>
    </section>

    <div class="filter-row anim" style="--d:90ms">
      <div class="pills">
        ${[
          ["transactions", "Transactions"],
          ["dues", "Studio dues"],
          ["payouts", "Editor payouts"],
          ["profit", "Profit & margin"],
          ["audit", "Audit & checks"],
        ]
          .map(([id, lbl]) => `<button class="pill ${(state.accSubTab || "transactions") === id ? "active" : ""}" data-acc-sub="${id}">${lbl}</button>`)
          .join("")}
      </div>
      <div class="filter-actions">
        <button class="round-btn ghost" id="accCsvBtn" title="Export CSV">↓</button>
        <button class="round-btn" id="newInvBtn" title="Add Invoice">${ICONS.plus}</button>
      </div>
    </div>

    <div class="accounts-grid">
      <article class="card anim" style="--d:140ms">
        ${(() => {
          const st = state.accSubTab || "transactions";
          const payoutsSum = state.invoices.filter((i) => i.status === "payout").reduce((s, i) => s + Number(i.amount || 0), 0);
          const exSum = (window.AvidiusExtra?.expenses || []).reduce((s, e) => s + Number(e.amount || 0), 0);
          const profit = received - payoutsSum - exSum;
          const margin = received > 0 ? Math.round((profit / received) * 100) : 0;

          if (st === "profit") {
            return `<div class="card-head"><div><h2 class="card-title">Profit &amp; margin</h2><p class="card-sub">Live reconciliation across invoices, editor fees &amp; expenses</p></div><span class="chip">${margin}% margin</span></div>
              <div class="acc-summary-grid" style="margin-top:12px">
                <div class="suite-kpi"><span>Collected</span><strong>${fmtINR(received)}</strong></div>
                <div class="suite-kpi"><span>Editor payouts</span><strong>${fmtINR(payoutsSum)}</strong></div>
                <div class="suite-kpi"><span>Expenses</span><strong>${fmtINR(exSum)}</strong></div>
                <div class="suite-kpi"><span>Net profit</span><strong>${fmtINR(profit)}</strong></div>
              </div>`;
          }
          if (st === "audit") {
            const dups = state.invoices.filter((v, idx, arr) => arr.findIndex((x) => x.client === v.client && x.amount === v.amount) !== idx);
            return `<div class="card-head"><div><h2 class="card-title">Audit &amp; checks</h2><p class="card-sub">Reconciliation &amp; duplicate entry verification</p></div><span class="chip">${dups.length ? dups.length + " flags" : "Clean"}</span></div>
              <div class="ledger-list">
                <div class="ledger-row" style="grid-template-columns:1fr auto"><strong>Total ledger entries checked</strong><span class="chip">${state.invoices.length}</span></div>
                <div class="ledger-row" style="grid-template-columns:1fr auto"><strong>Potential duplicate invoices</strong><span class="chip">${dups.length}</span></div>
                <div class="ledger-row" style="grid-template-columns:1fr auto"><strong>Unpaid client balance</strong><strong>${fmtINR(pending)}</strong></div>
                <div class="ledger-row" style="grid-template-columns:1fr auto"><strong>Editor payout balance</strong><strong>${fmtINR(payoutsSum)}</strong></div>
              </div>`;
          }

          const list =
            st === "dues"
              ? state.invoices.filter((i) => i.status === "due")
              : st === "payouts"
              ? state.invoices.filter((i) => i.status === "payout")
              : state.invoices;

          return `<div class="card-head">
            <div>
              <h2 class="card-title">${st === "dues" ? "Studio dues" : st === "payouts" ? "Editor payouts" : "Recent ledger"}</h2>
              <p class="card-sub">Click any row to toggle Paid / Due status</p>
            </div>
            <span class="chip">${list.length} entries</span>
          </div>
          <div class="ledger-list">
            ${
              list.length
                ? list
                    .map(
                      (inv) => `
                  <div class="ledger-row" data-inv-id="${inv.id}" style="grid-template-columns:1.25fr 0.95fr 0.65fr auto auto auto">
                    <strong>${esc(inv.client)}</strong>
                    <span class="muted">${esc(inv.desc)}</span>
                    <strong>${fmtINR(inv.amount)}</strong>
                    <span class="status-pill ${inv.status === "paid" ? "paid" : "due"}">${inv.status === "paid" ? "Paid" : inv.status === "payout" ? "Payout" : "Due"}</span>
                    <button type="button" class="np-manual-btn" style="height:26px;padding:0 9px;font-size:11px" data-inv-pdf="${inv.id}" title="Print A4 PDF Invoice with UPI QR">PDF</button>
                    <button type="button" class="np-manual-btn" style="height:26px;padding:0 9px;font-size:11px" data-inv-wa="${inv.id}" title="Copy WhatsApp reminder">WA</button>
                  </div>`
                    )
                    .join("")
                : `<div class="suite-empty">No entries in this view.</div>`
            }
          </div>`;
        })()}
      </article>

      <div class="right-stack">
        <article class="card cream cream-stat anim" style="--d:100ms">
          <div class="card-head">
            <div>
              <h2 class="card-title">Pending receipts</h2>
              <p class="card-sub">${dueItems.length} client invoice${dueItems.length === 1 ? "" : "s"} · UPI QR ready</p>
            </div>
            <span class="card-icon">₹</span>
          </div>
          <div class="mini-inv-list">
            ${
              dueItems.length
                ? dueItems
                    .slice(0, 3)
                    .map(
                      (d) =>
                        `<div class="mini-inv-row"><span>${d.client}</span><strong>${fmtINR(d.amount)}</strong></div>`
                    )
                    .join("")
                : `<div class="mini-inv-row"><span>All client invoices settled</span><strong>${ICONS.check}</strong></div>`
            }
          </div>
          <div class="cream-bottom" style="margin-top:8px">
            <div class="cream-big">₹${fmtLakhs(pending)}<em>L</em></div>
            <button class="btn-dark" style="flex:0;white-space:nowrap" id="remindBtn">WhatsApp</button>
          </div>
        </article>

        <article class="card anim" style="--d:150ms">
          <div class="card-head">
            <div>
              <h2 class="card-title">Monthly cashflow</h2>
              <p class="card-sub">Last 4 months · +58% since Sep</p>
            </div>
          </div>
          <div class="bars-wrap" style="height:152px">
            <div class="bar-col"><span class="bar-val">2.4L</span><div class="bar-track"><div class="bar-fill" style="--h:48%;--bd:100ms"></div></div><span class="bar-lbl">Sep</span></div>
            <div class="bar-col"><span class="bar-val">2.9L</span><div class="bar-track"><div class="bar-fill" style="--h:62%;--bd:140ms"></div></div><span class="bar-lbl">Oct</span></div>
            <div class="bar-col"><span class="bar-val">3.2L</span><div class="bar-track"><div class="bar-fill" style="--h:76%;--bd:180ms"></div></div><span class="bar-lbl">Nov</span></div>
            <div class="bar-col"><span class="bar-val">3.8L</span><div class="bar-track"><div class="bar-fill cream" style="--h:98%;--bd:220ms"></div></div><span class="bar-lbl">Dec</span></div>
          </div>
        </article>
      </div>
    </div>
  `;
}

/* Trigger SVG circular arc animations after paint */
function animateArcs() {
  requestAnimationFrame(() => {
    setTimeout(() => {
      document.querySelectorAll("[data-target-offset]").forEach((el) => {
        el.setAttribute("stroke-dashoffset", el.dataset.targetOffset);
      });
    }, 80);
  });
}

/* Wire view-specific interactive events */
function bindViewEvents() {
  document.querySelectorAll("[data-pview]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.projView = btn.dataset.pview;
      renderView(false);
    });
  });

  document.querySelectorAll("[data-pstage]").forEach((sel) => {
    sel.addEventListener("change", () => {
      const p = state.projects.find((x) => x.id === sel.dataset.pstage);
      if (!p) return;
      p.stage = sel.value;
      if (p.stage === "Delivered") p.done = p.total;
      persistCloud();
      renderView(false);
      showToast(`${p.name} → ${p.stage}`);
    });
  });

  document.querySelectorAll("[data-pick-focus]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeProjectId = btn.dataset.pickFocus;
      switchTab("overview");
    });
  });

  document.getElementById("projAddBtn")?.addEventListener("click", openNewProjectModal);
  document.getElementById("projSearchBtn")?.addEventListener("click", () => document.getElementById("dockSearch")?.click());

  document.querySelectorAll("[data-acc-sub]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.accSubTab = btn.dataset.accSub;
      renderView(false);
    });
  });

  document.getElementById("accCsvBtn")?.addEventListener("click", () => {
    const rows = [["Client", "Description", "Amount", "Status"]];
    state.invoices.forEach((i) => rows.push([i.client, i.desc, i.amount, i.status]));
    const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = `avidius-accounts-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    showToast("Accounts CSV exported");
  });

  document.querySelectorAll(".pill[data-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.parentElement.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  document.querySelectorAll(".mode-btn[data-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.editMode = btn.dataset.mode;
      btn.parentElement.querySelectorAll(".mode-btn").forEach((m) => m.classList.remove("active"));
      btn.classList.add("active");
      showToast(`Workflow stage → ${state.editMode}`);
    });
  });

  const exportToggle = document.getElementById("exportToggle");
  if (exportToggle) {
    exportToggle.addEventListener("click", () => {
      state.exportOn = !state.exportOn;
      exportToggle.classList.toggle("on", state.exportOn);
      document.getElementById("exportPct").innerHTML = `${state.exportOn ? "62" : "00"}<em>%</em>`;
      showToast(state.exportOn ? "Render queue resumed" : "Render queue paused");
    });
  }

  const portalToggle = document.getElementById("portalToggle");
  if (portalToggle) {
    portalToggle.addEventListener("click", () => {
      state.portalOn = !state.portalOn;
      renderView(false);
      showToast(state.portalOn ? "Client showcase is live" : "Client showcase paused");
    });
  }

  const syncBtn = document.getElementById("syncNowBtn");
  if (syncBtn) syncBtn.addEventListener("click", () => showToast("Firestore SHA-256 snapshot synced"));

  const newProjBtn = document.getElementById("newProjBtn");
  if (newProjBtn) newProjBtn.addEventListener("click", openNewProjectModal);

  document.querySelectorAll("[data-goto-tab]").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.gotoTab));
  });

  document.querySelectorAll("[data-open-suite]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (window.openAvidiusSuite) window.openAvidiusSuite(btn.dataset.openSuite, true);
    });
  });

  document.querySelectorAll(".bo-swatch[data-bo-theme]").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyGlobalTheme(btn.dataset.boTheme);
      saveLocal();
      persistCloud();
      showToast(`App theme → ${btn.title.split(" (")[0]}`);
    });
  });

  document.querySelectorAll(".bo-story-row[data-pick-proj], .proj-chip[data-pick-proj]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeProjectId = btn.dataset.pickProj;
      saveLocal();
      renderView(false);
    });
  });

  document.querySelectorAll(".bo-pill[data-filter], .bo-chip[data-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.parentElement.querySelectorAll("[data-filter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  const copyUpdateBtn = document.getElementById("copyUpdateBtn");
  if (copyUpdateBtn) {
    copyUpdateBtn.addEventListener("click", () => {
      const ap = state.projects.find((p) => p.id === state.activeProjectId) || state.projects[0];
      const pct = ap.total > 0 ? Math.min(100, Math.round((ap.done / ap.total) * 100)) : 0;
      const msg = `${ap.name} (${ap.stage || "Editing"}): ${pct}% completed (${ap.done}/${ap.total} cuts). Due ${ap.due}.`;
      navigator.clipboard?.writeText(msg).catch(() => {});
      showToast("Client update copied");
    });
  }

  document.getElementById("apStageSel")?.addEventListener("change", (ev) => {
    const ap = state.projects.find((p) => p.id === state.activeProjectId) || state.projects[0];
    if (!ap) return;
    ap.stage = ev.target.value;
    if (ap.stage === "Delivered") ap.done = ap.total;
    if (ap.stage === "Pending") ap.done = 0;
    persistCloud();
    renderView(false);
    showToast(`${ap.name} → ${ap.stage}`);
  });

  document.getElementById("editProjBtn")?.addEventListener("click", () => {
    const ap = state.projects.find((p) => p.id === state.activeProjectId) || state.projects[0];
    if (!ap) return;
    crudTitle.textContent = "Edit project";
    document.getElementById("crudSub").textContent = "Updates save locally and sync to Firebase.";
    crudModal.querySelector(".auth-card")?.classList.remove("wide");
    crudForm.innerHTML = `
      <input type="text" name="name" value="${esc(ap.name)}" placeholder="Couple / project name" required />
      <input type="text" name="sub" value="${esc(ap.sub || "")}" placeholder="Deliverables &amp; team" />
      <input type="text" name="due" value="${esc(ap.due || "")}" placeholder="Due date (e.g. Dec 28)" />
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
        <input type="number" name="done" value="${Number(ap.done || 0)}" min="0" placeholder="Done cuts" />
        <input type="number" name="total" value="${Number(ap.total || 1)}" min="1" placeholder="Total cuts" />
      </div>
      <select name="stage">
        ${["Pending", "Editing", "Review", "Revision", "Delivered"]
          .map((st) => `<option value="${st}" ${(ap.stage || "Editing") === st ? "selected" : ""}>${st}</option>`)
          .join("")}
      </select>
      <button type="submit" class="btn-cream-full">Save changes</button>
    `;
    crudForm.onsubmit = (e) => {
      e.preventDefault();
      const fd = new FormData(crudForm);
      ap.name = fd.get("name").toString().trim();
      ap.sub = fd.get("sub").toString().trim();
      ap.due = fd.get("due").toString().trim();
      ap.done = Number(fd.get("done") || 0);
      ap.total = Math.max(1, Number(fd.get("total") || 1));
      ap.stage = fd.get("stage").toString();
      persistCloud();
      closeCrudModal();
      renderView(false);
      showToast("Project updated");
    };
    crudModal.hidden = false;
  });

  document.getElementById("delProjBtn")?.addEventListener("click", () => {
    if (state.projects.length <= 1) {
      showToast("Keep at least 1 project");
      return;
    }
    const idx = state.projects.findIndex((p) => p.id === state.activeProjectId);
    if (idx < 0) return;
    const [removed] = state.projects.splice(idx, 1);
    state.activeProjectId = state.projects[0].id;
    persistCloud();
    renderView(false);
    showToast(`Deleted ${removed.name}`);
  });

  const newInvBtn = document.getElementById("newInvBtn");
  if (newInvBtn) newInvBtn.addEventListener("click", openNewInvoiceModal);

  document.querySelectorAll(".pill[data-editor-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeEditorId = btn.dataset.editorId;
      saveLocal();
      renderView(false);
    });
  });

  const newEditorBtn = document.getElementById("newEditorBtn");
  if (newEditorBtn) newEditorBtn.addEventListener("click", openNewEditorModal);

  document.querySelectorAll(".em-task-btn[data-task-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const ed = state.editors.find((e) => e.id === state.activeEditorId) || state.editors[0];
      const task = ed.tasks.find((t) => t.id === btn.dataset.taskId);
      if (!task) return;
      task.done = !task.done;
      persistCloud();
      renderView(false);
      showToast(task.done ? "Task marked completed" : "Task reopened");
    });
  });

  document.getElementById("edRecordPayBtn")?.addEventListener("click", () => {
    const ed = state.editors.find((e) => e.id === state.activeEditorId) || state.editors[0];
    if (!ed) return;
    const due = Math.max(0, Number(ed.earned || 0) - Number(ed.paid || 0));
    const amt = Number(prompt(`Record payment to ${ed.name} (INR):`, String(due || 5000)));
    if (!amt || amt <= 0) return;
    ed.paid = Number(ed.paid || 0) + amt;
    state.invoices.unshift({
      id: "i" + Date.now(),
      client: `${ed.name} (Editor Fee)`,
      desc: "Editor payout · UPI",
      amount: amt,
      method: "UPI",
      status: "payout",
    });
    persistCloud();
    renderView(false);
    showToast(`Paid ${fmtINR(amt)} to ${ed.name}`);
  });

  document.querySelectorAll(".zone[data-zone]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedZone = btn.dataset.zone;
      renderView(false);
    });
  });

  document.querySelectorAll(".mode-btn[data-zmode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.zoneMode = btn.dataset.zmode;
      btn.parentElement.querySelectorAll(".mode-btn").forEach((m) => m.classList.remove("active"));
      btn.classList.add("active");
      showToast(`${ZONES[state.selectedZone].name} → ${state.zoneMode}`);
    });
  });

  const slider = document.getElementById("delivSlider");
  if (slider) {
    slider.addEventListener("input", () => {
      state.deliverProgress = Number(slider.value);
      document.getElementById("delivVal").innerHTML = `${state.deliverProgress}<em>%</em>`;
    });
  }

  document.querySelectorAll(".s-pill[data-sw]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const k = btn.dataset.sw;
      state.showcaseSwitches[k] = !state.showcaseSwitches[k];
      btn.classList.toggle("off", !state.showcaseSwitches[k]);
      btn.textContent = state.showcaseSwitches[k] ? "On" : "Off";
    });
  });

  const toggleFeaturedBtn = document.getElementById("toggleFeaturedBtn");
  if (toggleFeaturedBtn) {
    toggleFeaturedBtn.addEventListener("click", () => {
      openSlideshow(0);
    });
  }

  const openSlideshowBtn = document.getElementById("openSlideshowBtn");
  if (openSlideshowBtn) {
    openSlideshowBtn.addEventListener("click", () => openSlideshow(0));
  }

  document.querySelectorAll(".tile-run").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      openGalleryModal(btn.dataset.tile);
    });
  });

  const remindBtn = document.getElementById("remindBtn");
  if (remindBtn) remindBtn.addEventListener("click", () => showToast("WhatsApp reminder draft created"));

  document.querySelectorAll(".ledger-row[data-inv-id]").forEach((row) => {
    row.addEventListener("click", (e) => {
      if (e.target.closest("[data-inv-pdf]") || e.target.closest("[data-inv-wa]")) return;
      const inv = state.invoices.find((i) => i.id === row.dataset.invId);
      if (!inv) return;
      inv.status = inv.status === "paid" ? "due" : "paid";
      saveLocal();
      persistCloud();
      renderView(false);
      showToast(`${inv.client} → ${inv.status.toUpperCase()}`);
    });
  });

  document.querySelectorAll("[data-inv-pdf]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const inv = state.invoices.find((i) => i.id === btn.dataset.invPdf);
      if (inv && window.openAvidiusInvoicePDF) window.openAvidiusInvoicePDF(inv);
    });
  });

  document.querySelectorAll("[data-inv-wa]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const inv = state.invoices.find((i) => i.id === btn.dataset.invWa);
      if (!inv) return;
      const s = window.AvidiusExtra?.settings || {};
      const msg = `Hi ${inv.client}, reminder for ${inv.desc}: ${fmtINR(inv.amount)} (${inv.status.toUpperCase()}). UPI: ${s.upiId || "avidius@upi"} — ${s.companyName || "AVIDIUS Studio"}.`;
      navigator.clipboard?.writeText(msg).catch(() => {});
      showToast("WhatsApp invoice message copied");
    });
  });
}

function renderView() {
  const html =
    state.tab === "overview"
      ? renderOverview()
      : state.tab === "projects"
      ? renderProjects()
      : state.tab === "showcase"
      ? renderShowcase()
      : state.tab === "editors"
      ? renderEditors()
      : renderAccounts();

  viewContainer.innerHTML = html;
  viewContainer.classList.remove("view-exit");
  bindViewEvents();
  animateArcs();
}

function switchTab(next) {
  if (!TABS.includes(next)) return;
  if (next === "slideshow") {
    state.tab = "slideshow";
    syncChrome();
    openSlideshow(0);
    return;
  }
  if (lxiOverlay && !lxiOverlay.hidden) closeSlideshow(false);
  if (next === state.tab) return;
  state.tab = next;
  syncChrome();
  renderView();
}

/* Global navigation listeners */
document.querySelectorAll(".nav-btn").forEach((b) => b.addEventListener("click", () => switchTab(b.dataset.tab)));
document.querySelectorAll(".dock-btn[data-dock]").forEach((b) => b.addEventListener("click", () => switchTab(b.dataset.dock)));
document.querySelectorAll(".dot-ind").forEach((b) => b.addEventListener("click", () => switchTab(b.dataset.dot)));
document.getElementById("notifBtn").addEventListener("click", () => showToast("2 pending OCR revisions · 3 invoices due"));
document.getElementById("themeHintBtn").addEventListener("click", () => showToast("Connected: wededit-pro · v552"));

/* ================= FULLSCREEN 100svh RUNNING PROJECTS SLIDESHOW ================= */
const LXI_BACKDROPS = [
  `url('https://images.unsplash.com/photo-1764286954620-28029fbae9b6?fm=webp&q=78&w=1600&auto=format&fit=crop')`,
  `url('https://images.unsplash.com/photo-1743684821666-05b9c5046937?fm=webp&q=78&w=1600&auto=format&fit=crop')`,
  "radial-gradient(ellipse 60% 55% at 48% 26%, rgba(244, 212, 150, 0.50), transparent 65%), linear-gradient(135deg, #271f1a 0%, #614935 45%, #161412 100%)",
  "radial-gradient(ellipse 52% 68% at 28% 42%, rgba(228, 224, 214, 0.44), transparent 60%), linear-gradient(135deg, #202221 0%, #52504b 50%, #151514 100%)",
];

const lxiOverlay = document.getElementById("lxiOverlay");
const lxiBackdrop = document.getElementById("lxiBackdrop");
const lxiCounter = document.getElementById("lxiCounter");
const lxiMeta = document.getElementById("lxiMeta");
const lxiTitle = document.getElementById("lxiTitle");
const lxiSub = document.getElementById("lxiSub");
const lxiBarFill = document.getElementById("lxiBarFill");
const lxiPct = document.getElementById("lxiPct");
const lxiDots = document.getElementById("lxiDots");
const lxiPlayIcon = document.getElementById("lxiPlayIcon");
const lxiRingArc = document.getElementById("lxiRingArc");
const lxiBw = document.getElementById("lxiBw");

const LXI_CIRC = 2 * Math.PI * 19;
const LXI_DURATION = 5000;
let lxiIndex = 0;
let lxiPlaying = true;
let lxiElapsed = 0;
let lxiRaf = null;
let lxiLastTs = 0;

if (lxiRingArc) {
  lxiRingArc.setAttribute("stroke-dasharray", String(LXI_CIRC));
  lxiRingArc.setAttribute("stroke-dashoffset", String(LXI_CIRC));
}

function updatePlayGlyph() {
  if (!lxiPlayIcon) return;
  lxiPlayIcon.innerHTML = lxiPlaying
    ? `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>`
    : `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>`;
}

function renderSlide() {
  const list = state.projects && state.projects.length ? state.projects : [];
  if (!list.length) return;
  lxiIndex = (lxiIndex + list.length) % list.length;
  const p = list[lxiIndex];
  const pct = p.total > 0 ? Math.min(100, Math.round((p.done / p.total) * 100)) : 0;

  lxiCounter.textContent = `${String(lxiIndex + 1).padStart(2, "0")} / ${String(list.length).padStart(2, "0")}`;
  lxiMeta.textContent = `Running project · Due ${p.due}`;
  lxiTitle.textContent = p.name;
  lxiSub.textContent = `${p.sub} · ${p.done}/${p.total} cuts`;
  lxiBarFill.style.width = `${pct}%`;
  lxiPct.textContent = `${pct}%`;
  lxiBackdrop.style.backgroundImage = p.photo ? `url('${p.photo}')` : LXI_BACKDROPS[lxiIndex % LXI_BACKDROPS.length];

  lxiDots.innerHTML = list
    .map((_, i) => `<button type="button" class="lxi-dot ${i === lxiIndex ? "active" : ""}" data-lxi-dot="${i}" aria-label="Slide ${i + 1}"></button>`)
    .join("");
  lxiDots.querySelectorAll(".lxi-dot").forEach((b) => {
    b.addEventListener("click", () => {
      lxiIndex = Number(b.dataset.lxiDot);
      lxiElapsed = 0;
      renderSlide();
    });
  });
}

let lxiRingAccum = 0;
function lxiTick(ts) {
  if (!lxiOverlay || lxiOverlay.hidden) return;
  if (!lxiLastTs) lxiLastTs = ts;
  const dt = ts - lxiLastTs;
  lxiLastTs = ts;

  if (lxiPlaying) {
    lxiElapsed += dt;
    lxiRingAccum += dt;
    if (lxiElapsed >= LXI_DURATION) {
      lxiElapsed = 0;
      lxiIndex += 1;
      renderSlide();
    }
    if (lxiRingAccum >= 100) {
      lxiRingAccum = 0;
      const progress = Math.min(1, lxiElapsed / LXI_DURATION);
      lxiRingArc.setAttribute("stroke-dashoffset", String(LXI_CIRC * (1 - progress)));
    }
  }
  lxiRaf = requestAnimationFrame(lxiTick);
}

function openSlideshow(startIdx = 0) {
  if (!lxiOverlay) return;
  lxiIndex = startIdx;
  lxiElapsed = 0;
  lxiPlaying = true;
  lxiLastTs = 0;
  updatePlayGlyph();
  renderSlide();
  if (viewContainer) viewContainer.hidden = true;
  lxiOverlay.hidden = false;
  lxiOverlay.classList.remove("is-fs");
  cancelAnimationFrame(lxiRaf);
  lxiRaf = requestAnimationFrame(lxiTick);
}

function closeSlideshow(returnToOverview = false) {
  if (!lxiOverlay) return;
  lxiOverlay.hidden = true;
  lxiOverlay.classList.remove("is-fs");
  if (viewContainer) viewContainer.hidden = false;
  cancelAnimationFrame(lxiRaf);
  if (document.fullscreenElement && document.exitFullscreen) {
    document.exitFullscreen().catch(() => {});
  }
  if (returnToOverview && state.tab === "slideshow") {
    state.tab = "overview";
    syncChrome();
    renderView();
  }
}

document.getElementById("lxiBackBtn")?.addEventListener("click", () => closeSlideshow(true));
document.getElementById("lxiExpand")?.addEventListener("click", () => {
  const fs = lxiOverlay.classList.toggle("is-fs");
  if (fs && document.documentElement.requestFullscreen) {
    document.documentElement.requestFullscreen().catch(() => {});
  } else if (!fs && document.fullscreenElement && document.exitFullscreen) {
    document.exitFullscreen().catch(() => {});
  }
});

document.getElementById("lxiPrev")?.addEventListener("click", () => { lxiIndex -= 1; lxiElapsed = 0; renderSlide(); });
document.getElementById("lxiNext")?.addEventListener("click", () => { lxiIndex += 1; lxiElapsed = 0; renderSlide(); });
document.getElementById("lxiPlay")?.addEventListener("click", () => {
  lxiPlaying = !lxiPlaying;
  lxiLastTs = 0;
  updatePlayGlyph();
});
lxiBw?.addEventListener("click", () => {
  const bw = lxiBackdrop.classList.toggle("bw-matte");
  lxiBw.classList.toggle("active", bw);
  lxiBw.textContent = bw ? "B&W" : "CLR";
});
document.getElementById("lxiClose")?.addEventListener("click", () => closeSlideshow(true));

window.addEventListener("keydown", (e) => {
  if (!lxiOverlay || lxiOverlay.hidden) return;
  if (e.key === "Escape") closeSlideshow(true);
  if (e.key === "ArrowRight") { lxiIndex += 1; lxiElapsed = 0; renderSlide(); }
  if (e.key === "ArrowLeft") { lxiIndex -= 1; lxiElapsed = 0; renderSlide(); }
  if (e.key === " ") {
    e.preventDefault();
    lxiPlaying = !lxiPlaying;
    lxiLastTs = 0;
    updatePlayGlyph();
  }
});

/* Left dock play button opens Fullscreen Running Projects Slideshow */
const autoPlayBtn = document.getElementById("autoPlayBtn");
autoPlayBtn.addEventListener("click", () => {
  state.tab = "slideshow";
  syncChrome();
  openSlideshow(0);
  lxiOverlay.classList.add("is-fs");
  if (document.documentElement.requestFullscreen) {
    document.documentElement.requestFullscreen().catch(() => {});
  }
});

/* ================= STUDIO UTILITY TOOLS (LEFT FLOATING DOCK) ================= */
function openUtilityModal(title, subtitle, bodyHtml) {
  crudTitle.textContent = title;
  document.getElementById("crudSub").textContent = subtitle;
  crudModal.querySelector(".auth-card")?.classList.add("wide");
  crudForm.innerHTML = bodyHtml;
  crudForm.onsubmit = (e) => e.preventDefault();
  crudModal.hidden = false;
}

document.getElementById("dockSearch")?.addEventListener("click", () => {
  openUtilityModal(
    "Global Search",
    "Search across projects, invoices, and editors.",
    `<input type="text" id="gsInput" placeholder="Type couple, client, or editor name..." autofocus />
     <div id="gsResults" style="display:flex;flex-direction:column;gap:8px;margin-top:8px;max-height:280px;overflow-y:auto"></div>`
  );
  const inp = document.getElementById("gsInput");
  const out = document.getElementById("gsResults");
  const render = () => {
    const q = (inp.value || "").trim().toLowerCase();
    const hits = [
      ...state.projects.filter((p) => !q || p.name.toLowerCase().includes(q) || (p.sub || "").toLowerCase().includes(q)).map((p) => ({ kind: "Project", label: p.name, meta: `Due ${p.due}` })),
      ...state.invoices.filter((i) => !q || i.client.toLowerCase().includes(q) || i.desc.toLowerCase().includes(q)).map((i) => ({ kind: "Invoice", label: i.client, meta: `${fmtINR(i.amount)} · ${i.status}` })),
      ...state.editors.filter((e) => !q || e.name.toLowerCase().includes(q)).map((e) => ({ kind: "Editor", label: e.name, meta: e.role })),
    ];
    out.innerHTML = hits.length
      ? hits.map((h) => `<div class="ledger-row" style="grid-template-columns:1fr auto"><strong>${esc(h.label)}<small style="display:block;font-weight:400;color:var(--ink-dim)">${esc(h.meta)}</small></strong><span class="chip">${h.kind}</span></div>`).join("")
      : `<div style="padding:16px;text-align:center;font-size:12px;color:var(--ink-dim)">No matches found.</div>`;
  };
  render();
  let t;
  inp.addEventListener("input", () => { clearTimeout(t); t = setTimeout(render, 150); });
});

document.getElementById("dockCalendar")?.addEventListener("click", () => {
  const rows = state.projects
    .map((p) => `<div class="ledger-row" style="grid-template-columns:1.3fr 1fr auto"><strong>${esc(p.name)}</strong><span class="muted">${esc(p.projectType || "Wedding film")}</span><span class="chip gold">${esc(p.due)}</span></div>`)
    .join("");
  openUtilityModal("Delivery Calendar", "Upcoming wedding film deadlines.", `<div class="ledger-list" style="margin-top:0">${rows || "No scheduled deadlines."}</div>`);
});

document.getElementById("dockInquiries")?.addEventListener("click", () => {
  const leads = [
    { name: "Kapoor & Singh", detail: "Highlight + Reels · Jan 18", budget: "₹72,000" },
    { name: "Joshi Destination", detail: "Full Wedding · Feb 04", budget: "₹1,15,000" },
    { name: "Verma Reception", detail: "Teaser Cut · Feb 19", budget: "₹38,000" },
  ];
  openUtilityModal(
    "Inquiries & Bookings",
    "Active leads ready to convert into projects.",
    `<div class="ledger-list" style="margin-top:0">
      ${leads.map((l) => `<div class="ledger-row" style="grid-template-columns:1.2fr 1fr auto"><strong>${esc(l.name)}<small style="display:block;font-weight:400;color:var(--ink-dim)">${esc(l.detail)}</small></strong><strong>${l.budget}</strong><button type="button" class="tile-run" data-book="${esc(l.name)}">Book</button></div>`).join("")}
    </div>`
  );
  crudForm.querySelectorAll("[data-book]").forEach((btn) => {
    btn.addEventListener("click", () => {
      closeCrudModal();
      openNewProjectModal();
      const nameInp = crudForm.querySelector('input[name="name"]');
      if (nameInp) nameInp.value = btn.dataset.book;
    });
  });
});

document.getElementById("dockMusic")?.addEventListener("click", () => {
  const tracks = [
    { title: "Kudmayi (Acoustic)", fn: "Bridal Entry", mood: "Warm · Slow" },
    { title: "Din Shagna Da", fn: "Varmala", mood: "Classic · Emotional" },
    { title: "Ranjha Reprise", fn: "Highlight Film", mood: "Cinematic" },
    { title: "Kesariya Loft Edit", fn: "Haldi / Mehndi", mood: "Upbeat" },
    { title: "Sangeet Brass Drop", fn: "Party Teaser", mood: "128 BPM" },
  ];
  openUtilityModal(
    "Wedding Music Library",
    "Curated soundtrack picks by wedding function.",
    `<div class="ledger-list" style="margin-top:0">
      ${tracks.map((t) => `<div class="ledger-row" style="grid-template-columns:1.3fr 1fr auto"><strong>${t.title}<small style="display:block;font-weight:400;color:var(--ink-dim)">${t.mood}</small></strong><span class="muted">${t.fn}</span><span class="chip">Ready</span></div>`).join("")}
    </div>`
  );
});

document.getElementById("dockBackup")?.addEventListener("click", () => {
  const payload = JSON.stringify(
    { exportedAt: new Date().toISOString(), projects: state.projects, invoices: state.invoices, editors: state.editors, theme: state.boTheme },
    null,
    2
  );
  const blob = new Blob([payload], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `avidius-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast("Backup JSON downloaded");
});

window.addEventListener("resize", moveNavSlider);

function applyGlobalTheme(themeId) {
  const t = themeId || "golden";
  state.boTheme = t;
  document.body.setAttribute("data-theme", t);
  const shell = document.querySelector(".bo-shell");
  if (shell) shell.setAttribute("data-theme", t);
  document.querySelectorAll(".bo-swatch").forEach((b) => {
    b.classList.toggle("active", b.dataset.boTheme === t);
  });
}

function mountGlobalSwatches() {
  const wrap = document.getElementById("globalSwatches");
  if (!wrap) return;
  wrap.innerHTML = BO_THEMES.map(
    (t) =>
      `<button type="button" class="bo-swatch ${(state.boTheme || "golden") === t.id ? "active" : ""}" data-bo-theme="${t.id}" title="${t.label}" style="background:linear-gradient(135deg,${t.dot} 48%,${t.ring} 52%)"></button>`
  ).join("");
  wrap.querySelectorAll(".bo-swatch").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyGlobalTheme(btn.dataset.boTheme);
      saveLocal();
      persistCloud();
      showToast(`App theme → ${btn.title.split(" (")[0]}`);
    });
  });
}

/* Expose live state for modules.js (Reports, Search, CSV) */
window.state = state;

/* Boot straight into pure Running Projects Slideshow with global theme */
applyGlobalTheme(state.boTheme || "golden");
mountGlobalSwatches();
syncChrome();
renderView(false);
openSlideshow(0);
requestAnimationFrame(() => moveNavSlider());
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => moveNavSlider());
}

/* ================= FIREBASE CLOUD AUTH & SYNC ================= */
let authMode = "signin";
let cloudSyncTimer = null;

function persistCloud() {
  saveLocal();
  if (!window.AvidiusCloud || !window.AvidiusCloud.getCurrentUser()) return;
  clearTimeout(cloudSyncTimer);
  cloudSyncTimer = setTimeout(() => {
    window.AvidiusCloud.saveCloudState({
      editMode: state.editMode,
      exportOn: state.exportOn,
      portalOn: state.portalOn,
      selectedZone: state.selectedZone,
      zoneMode: state.zoneMode,
      deliverProgress: state.deliverProgress,
      featuredLive: state.featuredLive,
      showcaseSwitches: state.showcaseSwitches,
      activeProjectId: state.activeProjectId,
      activeEditorId: state.activeEditorId,
      projects: state.projects,
      invoices: state.invoices,
      editors: state.editors,
    }).catch(() => {});
  }, 400);
}

/* ================= CRUD MODALS (PROJECTS & INVOICES) ================= */
const crudModal = document.getElementById("crudModal");
const crudTitle = document.getElementById("crudTitle");
const crudForm = document.getElementById("crudForm");
const crudCloseBtn = document.getElementById("crudCloseBtn");

function closeCrudModal() {
  if (crudModal) {
    crudModal.hidden = true;
    crudModal.querySelector(".auth-card")?.classList.remove("wide");
  }
}
if (crudCloseBtn) crudCloseBtn.addEventListener("click", closeCrudModal);
if (crudModal) {
  crudModal.addEventListener("click", (e) => {
    if (e.target === crudModal) closeCrudModal();
  });
}

function openNewProjectModal() {
  crudTitle.textContent = "New wedding project";
  document.getElementById("crudSub").textContent = "Your draft saves locally and syncs to Firebase when signed in.";
  crudModal.querySelector(".auth-card")?.classList.add("wide");

  const editorOpts = [
    "Satish Tiwari",
    ...state.editors.map((e) => e.name),
  ].map((n) => `<option value="${esc(n)}">${esc(n)}</option>`).join("");

  const baseFuncs = ["Full Wedding", "Haldi", "Mehndi", "Wedding", "Reception", "Sangeet", "Highlights"];

  crudForm.innerHTML = `
    <div class="np-grid">
      <div class="np-field">
        <label>Couple / project name</label>
        <input type="text" name="name" placeholder="e.g. Aarav &amp; Meera" required />
      </div>
      <div class="np-field">
        <label>Studio</label>
        <select name="studio">
          <option value="AVIDIUS Studio">AVIDIUS Studio</option>
          <option value="Momment Innovator">Momment Innovator</option>
          <option value="Direct Client">Direct Client</option>
          <option value="Other">Other</option>
        </select>
      </div>
      <div class="np-field">
        <label>Editing start date</label>
        <input type="date" name="startDate" />
      </div>
      <div class="np-field">
        <label>Delivery deadline</label>
        <input type="date" name="dueDate" />
      </div>
      <div class="np-field">
        <label>Studio amount (₹)</label>
        <input type="number" name="studioAmount" placeholder="0" min="0" value="0" />
      </div>
      <div class="np-field">
        <label>Project type</label>
        <select name="projectType">
          <option value="Wedding film">Wedding film</option>
          <option value="Highlight + Teaser">Highlight + Teaser</option>
          <option value="Reels Package">Reels Package</option>
          <option value="Pre-wedding">Pre-wedding</option>
          <option value="Full Documentary">Full Documentary</option>
        </select>
      </div>
      <div class="np-field">
        <label>Assign editor</label>
        <select name="editor">${editorOpts}</select>
      </div>
      <div class="np-field">
        <label>Editor fee (₹)</label>
        <input type="number" name="editorFee" id="npEditorFee" min="0" value="0" />
      </div>

      <div class="np-field full">
        <label>Functions</label>
        <div class="np-funcs" id="npFuncs">
          ${baseFuncs.map((f) => `<label class="np-fn"><input type="checkbox" name="funcs" value="${esc(f)}" />${esc(f)}</label>`).join("")}
        </div>
        <div class="np-manual-row">
          <input type="text" id="npManualInput" placeholder="+ Manual function (e.g. Ring Ceremony)" />
          <button type="button" class="np-manual-btn" id="npManualAddBtn">Add</button>
        </div>
      </div>

      <div class="np-field full">
        <div class="np-summary">
          <span>Select only the functions each editor will work on.</span>
          <span>Total editor fees <strong id="npFeeTotal">₹0</strong></span>
        </div>
      </div>

      <div class="np-field full">
        <label class="np-photo-drop">
          <span id="npPhotoLabel">+ Add couple photo (JPG, PNG or WebP · up to 10 MB)</span>
          <span class="chip">Browse</span>
          <input type="file" name="photo" id="npPhotoInput" accept="image/jpeg,image/png,image/webp" />
        </label>
      </div>
    </div>

    <div class="np-actions">
      <button type="button" class="auth-demo-btn" id="npCancelBtn">Cancel</button>
      <button type="submit" class="btn-cream-full">Create project</button>
    </div>
  `;

  let uploadedPhoto = "";
  const feeInput = document.getElementById("npEditorFee");
  const feeTotal = document.getElementById("npFeeTotal");
  feeInput?.addEventListener("input", () => {
    feeTotal.textContent = fmtINR(Number(feeInput.value || 0));
  });

  document.getElementById("npManualAddBtn")?.addEventListener("click", () => {
    const inp = document.getElementById("npManualInput");
    const val = (inp?.value || "").trim();
    if (!val) return;
    const lbl = document.createElement("label");
    lbl.className = "np-fn";
    lbl.innerHTML = `<input type="checkbox" name="funcs" value="${esc(val)}" checked />${esc(val)}`;
    document.getElementById("npFuncs")?.appendChild(lbl);
    inp.value = "";
  });

  document.getElementById("npPhotoInput")?.addEventListener("change", (ev) => {
    const file = ev.target.files?.[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      showToast("Photo must be under 10 MB");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      uploadedPhoto = String(reader.result || "");
      document.getElementById("npPhotoLabel").textContent = `Photo selected: ${file.name}`;
    };
    reader.readAsDataURL(file);
  });

  document.getElementById("npCancelBtn")?.addEventListener("click", closeCrudModal);

  crudForm.onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(crudForm);
    const funcs = fd.getAll("funcs").map((x) => x.toString());
    const rawDue = (fd.get("dueDate") || "").toString();
    const dueLabel = rawDue
      ? new Date(rawDue + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short" })
      : "TBD";
    const studio = (fd.get("studio") || "AVIDIUS Studio").toString();
    const pType = (fd.get("projectType") || "Wedding film").toString();
    const editor = (fd.get("editor") || "Satish Tiwari").toString();
    const studioAmt = Number(fd.get("studioAmount") || 0);
    const editorFee = Number(fd.get("editorFee") || 0);
    const id = "p" + Date.now();

    state.projects.unshift({
      id,
      name: fd.get("name").toString().trim(),
      studio,
      projectType: pType,
      startDate: (fd.get("startDate") || "").toString(),
      dueDate: rawDue,
      due: dueLabel,
      studioAmount: studioAmt,
      editor,
      editorFee,
      functions: funcs,
      photo: uploadedPhoto || "",
      sub: `${pType} · ${funcs.length ? funcs.length + " functions" : "Full scope"} · ${editor}`,
      done: 0,
      total: Math.max(4, funcs.length || 4),
    });

    if (studioAmt > 0) {
      state.invoices.unshift({
        id: "i" + Date.now(),
        client: fd.get("name").toString().trim(),
        desc: `${pType} (${studio})`,
        amount: studioAmt,
        status: "due",
      });
    }

    state.activeProjectId = id;
    persistCloud();
    closeCrudModal();
    renderView();
    showToast("Project created");
  };
  crudModal.hidden = false;
}

function openNewInvoiceModal() {
  crudTitle.textContent = "Add Invoice / Payout";
  crudForm.innerHTML = `
    <input type="text" name="client" placeholder="Client or editor name" required />
    <input type="text" name="desc" placeholder="Description (e.g. Teaser + Reels)" required />
    <input type="number" name="amount" placeholder="Amount in INR (e.g. 45000)" min="1" required />
    <select name="status">
      <option value="due">Due (Client pending)</option>
      <option value="paid">Paid</option>
      <option value="payout">Editor Payout</option>
    </select>
    <button type="submit" class="btn-cream-full">Save Entry</button>
  `;
  crudForm.onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(crudForm);
    state.invoices.unshift({
      id: "i" + Date.now(),
      client: fd.get("client").toString().trim(),
      desc: fd.get("desc").toString().trim(),
      amount: Number(fd.get("amount")),
      status: fd.get("status").toString(),
    });
    persistCloud();
    closeCrudModal();
    renderView(false);
    showToast("Ledger entry added");
  };
  crudModal.hidden = false;
}

function openNewEditorModal() {
  crudTitle.textContent = "Add Editor";
  crudForm.innerHTML = `
    <input type="text" name="name" placeholder="Full name (e.g. Kabir Joshi)" required />
    <input type="text" name="role" placeholder="Role (e.g. Junior Editor · Reels)" required />
    <input type="number" name="earned" placeholder="Agreed fee in INR (e.g. 25000)" min="0" required />
    <select name="status">
      <option value="Available">Available</option>
      <option value="Cutting">Cutting</option>
    </select>
    <button type="submit" class="btn-cream-full">Add to Roster</button>
  `;
  crudForm.onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(crudForm);
    const name = fd.get("name").toString().trim();
    const parts = name.split(/\s+/).filter(Boolean);
    const initials = parts.length >= 2 ? (parts[0][0] + parts[1][0]).toUpperCase() : name.slice(0, 2).toUpperCase();
    const id = "e" + Date.now();
    state.editors.push({
      id,
      name,
      initials,
      role: fd.get("role").toString().trim(),
      status: fd.get("status").toString(),
      onTime: 100,
      earned: Number(fd.get("earned")),
      paid: 0,
      tasks: [{ id: "t" + Date.now(), title: "Onboarding · First Cut", due: "TBD", done: false }],
    });
    state.activeEditorId = id;
    persistCloud();
    closeCrudModal();
    renderView(false);
    showToast("Editor added to roster");
  };
  crudModal.hidden = false;
}

/* ================= MATTE B&W SHOWCASE GALLERY MODAL ================= */
const GAL_FRAMES = [
  { title: "The Palace Courtyard", meta: "4K 24fps · Natural golden hour", bg: "radial-gradient(ellipse 60% 70% at 32% 28%, rgba(235, 202, 148, 0.58), transparent 62%), linear-gradient(135deg, #2d251e 0%, #5c4b3c 48%, #1f1b17 100%)" },
  { title: "Vows at Dusk", meta: "4K 24fps · Matte silver-gelatin", bg: "radial-gradient(ellipse 55% 65% at 68% 34%, rgba(214, 198, 174, 0.52), transparent 60%), linear-gradient(135deg, #1b1d1c 0%, #44423c 52%, #141518 100%)" },
  { title: "Sangeet Lights", meta: "128 BPM · Dynamic film grain", bg: "radial-gradient(ellipse 60% 55% at 50% 24%, rgba(244, 212, 150, 0.56), transparent 65%), linear-gradient(135deg, #271f1a 0%, #614935 45%, #161412 100%)" },
  { title: "Editorial Finale", meta: "Cinema Master · Color & B&W", bg: "radial-gradient(ellipse 52% 68% at 28% 42%, rgba(228, 224, 214, 0.45), transparent 60%), linear-gradient(135deg, #202221 0%, #52504b 50%, #151514 100%)" },
];

const galleryModal = document.getElementById("galleryModal");
const galStage = document.getElementById("galStage");
const galFilterToggle = document.getElementById("galFilterToggle");
const galCloseBtn = document.getElementById("galCloseBtn");
const galThumbs = document.getElementById("galThumbs");

function setGalFrame(idx) {
  const f = GAL_FRAMES[idx] || GAL_FRAMES[0];
  document.getElementById("galFrameTitle").textContent = f.title;
  document.getElementById("galFrameMeta").textContent = f.meta;
  const frameEl = galStage.querySelector(".gal-film-frame");
  if (frameEl) frameEl.style.background = f.bg;
  document.querySelectorAll(".gal-thumb").forEach((t, i) => t.classList.toggle("active", i === idx));
}

function openGalleryModal(title) {
  document.getElementById("galTitle").textContent = title || "Royal Udaipur";
  galThumbs.innerHTML = GAL_FRAMES.map(
    (f, i) => `<button type="button" class="gal-thumb ${i === 0 ? "active" : ""}" data-gf="${i}"><strong>0${i + 1}</strong>${f.title}</button>`
  ).join("");
  galThumbs.querySelectorAll(".gal-thumb").forEach((btn) => {
    btn.addEventListener("click", () => setGalFrame(Number(btn.dataset.gf)));
  });
  setGalFrame(0);
  galleryModal.hidden = false;
}

if (galCloseBtn) galCloseBtn.addEventListener("click", () => (galleryModal.hidden = true));
if (galleryModal) {
  galleryModal.addEventListener("click", (e) => {
    if (e.target === galleryModal) galleryModal.hidden = true;
  });
}
if (galFilterToggle) {
  galFilterToggle.addEventListener("click", () => {
    const bw = galStage.classList.toggle("bw-matte");
    galFilterToggle.classList.toggle("active", bw);
    galFilterToggle.textContent = bw ? "B&W Matte" : "Color Grade";
  });
}

const authModal = document.getElementById("authModal");
const userPill = document.getElementById("userPill");
const userAvatar = document.getElementById("userAvatar");
const userName = document.getElementById("userName");
const userSub = document.getElementById("userSub");
const authSignedOutView = document.getElementById("authSignedOutView");
const authSignedInView = document.getElementById("authSignedInView");
const signedInEmail = document.getElementById("signedInEmail");
const authForm = document.getElementById("authForm");
const authError = document.getElementById("authError");
const authSubmitBtn = document.getElementById("authSubmitBtn");

function openAuthModal() {
  if (!authModal) return;
  authError.textContent = "";
  authModal.hidden = false;
}
function closeAuthModal() {
  if (!authModal) return;
  authModal.hidden = true;
}

if (userPill) userPill.addEventListener("click", openAuthModal);
const authCloseBtn = document.getElementById("authCloseBtn");
if (authCloseBtn) authCloseBtn.addEventListener("click", closeAuthModal);
const authSkipBtn = document.getElementById("authSkipBtn");
if (authSkipBtn) authSkipBtn.addEventListener("click", closeAuthModal);
document.getElementById("googleSignInBtn")?.addEventListener("click", async () => {
  if (!window.AvidiusCloud?.signInGoogle) return;
  try {
    await window.AvidiusCloud.signInGoogle();
    closeAuthModal();
    showToast("Signed in with Google");
  } catch (err) {
    authError.textContent = err.message || "Google sign-in failed.";
  }
});
if (authModal) {
  authModal.addEventListener("click", (e) => {
    if (e.target === authModal) closeAuthModal();
  });
}

document.querySelectorAll(".auth-tab[data-auth-mode]").forEach((btn) => {
  btn.addEventListener("click", () => {
    authMode = btn.dataset.authMode;
    document.querySelectorAll(".auth-tab").forEach((b) => b.classList.toggle("active", b === btn));
    authSubmitBtn.textContent = authMode === "signup" ? "Create Account" : "Sign In";
    authError.textContent = "";
  });
});

if (authForm) {
  authForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!window.AvidiusCloud) {
      authError.textContent = "Firebase SDK is still loading. Try again.";
      return;
    }
    const email = document.getElementById("authEmail").value.trim();
    const pass = document.getElementById("authPassword").value;
    authError.textContent = "";
    authSubmitBtn.disabled = true;
    try {
      if (authMode === "signup") {
        await window.AvidiusCloud.signUpEmail(email, pass);
        showToast("Account created and connected");
      } else {
        await window.AvidiusCloud.signInEmail(email, pass);
        showToast("Signed in to avidius-glass-os");
      }
      closeAuthModal();
    } catch (err) {
      authError.textContent = err.message || "Authentication failed.";
    } finally {
      authSubmitBtn.disabled = false;
    }
  });
}

const syncPushBtn = document.getElementById("syncPushBtn");
if (syncPushBtn) {
  syncPushBtn.addEventListener("click", async () => {
    if (!window.AvidiusCloud) return;
    try {
      await window.AvidiusCloud.saveCloudState({
        editMode: state.editMode,
        exportOn: state.exportOn,
        portalOn: state.portalOn,
        selectedZone: state.selectedZone,
        zoneMode: state.zoneMode,
        deliverProgress: state.deliverProgress,
        featuredLive: state.featuredLive,
        showcaseSwitches: state.showcaseSwitches,
      });
      showToast("Saved to Firestore (Mumbai)");
    } catch (err) {
      showToast("Sync error: check connection");
    }
  });
}

const signOutBtn = document.getElementById("signOutBtn");
if (signOutBtn) {
  signOutBtn.addEventListener("click", async () => {
    if (!window.AvidiusCloud) return;
    await window.AvidiusCloud.logoutUser();
    closeAuthModal();
    showToast("Signed out");
  });
}

/* Auto-save only on explicit mutations (not every random click) */

/* Wait briefly for ESM module window.AvidiusCloud to mount */
function connectCloudWatcher(attempts = 0) {
  if (!window.AvidiusCloud) {
    if (attempts < 25) setTimeout(() => connectCloudWatcher(attempts + 1), 150);
    return;
  }
  window.AvidiusCloud.watchAuth(async (user) => {
    if (user) {
      const label = (user.email || "User").split("@")[0];
      userAvatar.textContent = label.slice(0, 2).toUpperCase();
      userName.textContent = label;
      userSub.textContent = "Cloud synced";
      if (signedInEmail) signedInEmail.textContent = user.email || "";
      if (authSignedOutView) authSignedOutView.hidden = true;
      if (authSignedInView) authSignedInView.hidden = false;
      try {
        const saved = await window.AvidiusCloud.loadCloudState(user.uid);
        if (saved) {
          ["editMode", "exportOn", "portalOn", "selectedZone", "zoneMode", "deliverProgress", "featuredLive", "activeProjectId", "activeEditorId", "boTheme"].forEach((k) => {
            if (saved[k] !== undefined) state[k] = saved[k];
          });
          if (Array.isArray(saved.projects) && saved.projects.length) state.projects = saved.projects;
          if (Array.isArray(saved.invoices) && saved.invoices.length) state.invoices = saved.invoices;
          if (Array.isArray(saved.editors) && saved.editors.length) state.editors = saved.editors;
          if (saved.showcaseSwitches) state.showcaseSwitches = { ...state.showcaseSwitches, ...saved.showcaseSwitches };
          saveLocal();
        }
      } catch (e) {
        console.warn("Cloud load skipped:", e);
      }
      state.tab = "slideshow";
      syncChrome();
      openSlideshow(0);
    } else {
      userAvatar.textContent = "ST";
      userName.textContent = "Sign In";
      userSub.textContent = "avidius-glass-os";
      if (authSignedOutView) authSignedOutView.hidden = false;
      if (authSignedInView) authSignedInView.hidden = true;
    }
  });
}
connectCloudWatcher();
