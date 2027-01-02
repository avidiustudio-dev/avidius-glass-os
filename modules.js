/* =========================================================
   AVIDIUS Glass OS — Full Feature Suite (avidius.web.app)
   Revisions · Inquiries · Studios · Expenses · Reports · Trash · Settings · CSV Export
   Uses Glass OS locked window & all 6 global themes (no legacy CSS).
   ========================================================= */

(function () {
  const DEFAULT_DATA = {
    revisions: [
      {
        id: "rev1",
        project: "Sharma & Verma",
        priority: "High",
        due: "Dec 24",
        resolved: false,
        items: [
          { id: "c1", text: "Trim sangeet intro by 4 seconds", done: false },
          { id: "c2", text: "Warm skin tone on bridal entry clip", done: true },
        ],
      },
      {
        id: "rev2",
        project: "Royal Udaipur",
        priority: "Normal",
        due: "Dec 28",
        resolved: false,
        items: [{ id: "c3", text: "Lower crowd noise during vows", done: false }],
      },
    ],
    inquiries: [
      { id: "inq1", name: "Kapoor & Singh", phone: "9876543210", services: "Highlight + Reels", budget: 72000, stage: "Proposal sent", followUp: "Today" },
      { id: "inq2", name: "Joshi Destination", phone: "9826012345", services: "Full Wedding Film", budget: 115000, stage: "Contacted", followUp: "Dec 31" },
      { id: "inq3", name: "Verma Reception", phone: "9900112233", services: "Teaser Cut", budget: 38000, stage: "New", followUp: "Jan 02" },
    ],
    studios: [
      { id: "st1", name: "AVIDIUS Studio", city: "Raipur", rateNote: "₹28,000 / Full Wedding" },
      { id: "st2", name: "Momment Innovator", city: "Raipur", rateNote: "₹35,000 / Highlight + Film" },
      { id: "st3", name: "Direct Client", city: "India", rateNote: "Custom package" },
    ],
    expenses: [
      { id: "ex1", title: "4TB External SSD Backup", amount: 9500, category: "Business", date: "Dec 18" },
      { id: "ex2", title: "Music Licensing Pack", amount: 4200, category: "Reimbursable", date: "Dec 21" },
    ],
    trash: [],
    settings: {
      companyName: "AVIDIUS — Wedding Video Editing",
      ownerName: "Satish Tiwari",
      city: "Raipur, CG",
      phone: "+91-7772999955",
      upiId: "avidius@upi",
      targetProjects: 15,
      targetRevenue: 500000,
    },
    favorites: ["Kudmayi (Acoustic)", "Ranjha Reprise", "Arziyaan", "96 (Theme)"],
    customSongs: [],
    sampleReels: [],
    songNotes: {},
    songYtUrls: {},
    recentSongs: [],
    projectPlaylists: {},
    personalFinance: [
      { id: "pf1", title: "Studio Rent", amount: 12000, kind: "spent", category: "Home/Rent" },
      { id: "pf2", title: "Owner Draw", amount: 45000, kind: "received", category: "Income" },
      { id: "pf3", title: "OTT & Cloud Subscriptions", amount: 2499, kind: "spent", category: "OTT" },
    ],
    productionDesk: [
      { id: "pd1", project: "Sharma & Verma", drive: "RAID-A / Disk 2", backup: "Cloud + HDD-4TB", sizeGb: 184, estHrs: 24, loggedHrs: 18, retention: "Mar 2027" },
      { id: "pd2", project: "Royal Udaipur", drive: "RAID-B / NVMe 1", backup: "Cloud + HDD-4TB", sizeGb: 142, estHrs: 20, loggedHrs: 14, retention: "Apr 2027" },
    ],
  };

  function getYtId(url) {
    if (!url) return "";
    const m = String(url).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{11})/);
    return m ? m[1] : "";
  }

  const CATALOG_FUNCTIONS = [
    "All functions",
    "Pre-Wedding",
    "Engagement",
    "Mehendi",
    "Sangeet",
    "Baraat",
    "Groom Entry",
    "Bride entry",
    "Varmala",
    "Pheras",
    "Wedding",
    "Bidaai",
    "Reception",
    "Same Day Edit",
  ];

  const CATALOG_MOODS = ["All moods", "Romantic", "Emotional", "Royal", "Sufi", "Party", "Cinematic"];

  const CATALOG_SONGS = [
    { title: "Alfaaz", artist: "Hamza Malik", fn: "Pre-Wedding", mood: "Romantic" },
    { title: "All That's Left (Cinematic)", artist: "Voyageur", fn: "Pre-Wedding", mood: "Romantic" },
    { title: "Andes", artist: "Max LL", fn: "Pre-Wedding", mood: "Romantic" },
    { title: "Arrival", artist: "HEALER", fn: "Pre-Wedding", mood: "Romantic" },
    { title: "Baavre Ho Gaye", artist: "Suzonn", fn: "Pre-Wedding", mood: "Romantic" },
    { title: "Haareya", artist: "Arijit Singh", fn: "Pre-Wedding", mood: "Romantic" },
    { title: "A Thousand Years", artist: "JohnMichaelHowell", fn: "Engagement", mood: "Romantic" },
    { title: "Aarzu", artist: "Noor, Khan Madhurxo", fn: "Engagement", mood: "Romantic" },
    { title: "Agar Ho Tum Reprise", artist: "Adarsh Rao", fn: "Engagement", mood: "Romantic" },
    { title: "Ammiye", artist: "T-Series", fn: "Engagement", mood: "Romantic" },
    { title: "96 (Theme)", artist: "Govind Vasantha", fn: "Bride entry", mood: "Romantic" },
    { title: "Agar Ho Tum Reprise", artist: "Adarsh Rao", fn: "Bride entry", mood: "Romantic" },
    { title: "Aisa Milan", artist: "Release", fn: "Bride entry", mood: "Romantic" },
    { title: "Arziyaan", artist: "The Wedding Filmer", fn: "Bride entry", mood: "Romantic" },
    { title: "Baagay", artist: "The Wedding Filmer", fn: "Mehendi", mood: "Party" },
    { title: "Beawar", artist: "Raniwala 1881", fn: "Mehendi", mood: "Party" },
    { title: "Khayaal", artist: "Lost Stories", fn: "Mehendi", mood: "Party" },
    { title: "Malang", artist: "Noor Chahal", fn: "Mehendi", mood: "Party" },
    { title: "Mehendi", artist: "Aishwarya Bhandari Official", fn: "Mehendi", mood: "Party" },
    { title: "9XM House of Dance Set 7", artist: "DJ Shilpi Sharma", fn: "Sangeet", mood: "Party" },
    { title: "Ae Ajnabee", artist: "Aditya Rikhari, Ravator, Kutle Khan", fn: "Sangeet", mood: "Party" },
    { title: "Aao Ri Sajni", artist: "Adarsh Ajmera", fn: "Same Day Edit", mood: "Party" },
    { title: "Agar Ho Tum Reprise", artist: "Adarsh Rao", fn: "Same Day Edit", mood: "Party" },
    { title: "Aisa Milan", artist: "Release", fn: "Same Day Edit", mood: "Party" },
    { title: "Andes", artist: "Max LL", fn: "Same Day Edit", mood: "Party" },
    { title: "A Life Worth Living (Kesariyo)", artist: "Shashwat Sachdev, Chotu Khan", fn: "Baraat", mood: "Royal" },
    { title: "Aroma", artist: "Diljit Dosanjh", fn: "Baraat", mood: "Royal" },
    { title: "Beriaan", artist: "Hari & Sukhmani", fn: "Baraat", mood: "Royal" },
    { title: "Bin Tere", artist: "Tanishk Bagchi", fn: "Baraat", mood: "Royal" },
    { title: "DESAAN DA RAJA", artist: "Abhinav Mishra World", fn: "Baraat", mood: "Royal" },
    { title: "Anuv Jain X Lost Stories", artist: "Coke Studio India", fn: "Groom Entry", mood: "Royal" },
    { title: "Haske chali lado rani", artist: "Maanya", fn: "Groom Entry", mood: "Royal" },
    { title: "Ishq Da Chehra", artist: "T-Series", fn: "Groom Entry", mood: "Royal" },
    { title: "Kashni", artist: "Omega Originals", fn: "Groom Entry", mood: "Royal" },
    { title: "Aao Ri Sajni", artist: "Adarsh Ajmera", fn: "Varmala", mood: "Royal" },
    { title: "Aao Ri Sajni", artist: "Shubham Saurabh Music", fn: "Varmala", mood: "Royal" },
    { title: "Ae Ajnabee", artist: "Aditya Rikhari, Ravator, Kutle Khan", fn: "Varmala", mood: "Royal" },
    { title: "Agar Ho Tum Reprise", artist: "Adarsh Rao", fn: "Varmala", mood: "Royal" },
    { title: "Aahista Aahista", artist: "Raahi", fn: "Pheras", mood: "Cinematic" },
    { title: "Arziyaan", artist: "The Wedding Filmer", fn: "Pheras", mood: "Cinematic" },
    { title: "Baag Sunehra (Bridal Version)", artist: "Lost Stories", fn: "Pheras", mood: "Cinematic" },
    { title: "Buddham Saranam Gacchami", artist: "Gaurav Raina", fn: "Pheras", mood: "Cinematic" },
    { title: "Darmiyaan", artist: "T-Series", fn: "Pheras", mood: "Cinematic" },
    { title: "Aahista Aahista", artist: "Raahi", fn: "Wedding", mood: "Cinematic" },
    { title: "Andes", artist: "Max LL", fn: "Wedding", mood: "Cinematic" },
    { title: "Anuv Jain X Lost Stories", artist: "Coke Studio India", fn: "Wedding", mood: "Cinematic" },
    { title: "Arziyaan", artist: "The Wedding Filmer", fn: "Wedding", mood: "Cinematic" },
    { title: "Aarzu", artist: "Noor, Khan Madhurxo", fn: "Reception", mood: "Cinematic" },
    { title: "Ae Ajnabee", artist: "Aditya Rikhari, Ravator, Kutle Khan", fn: "Reception", mood: "Cinematic" },
    { title: "Back To Black (Afro Edit)", artist: "VESCU", fn: "Reception", mood: "Cinematic" },
    { title: "Beriaan", artist: "Hari & Sukhmani", fn: "Reception", mood: "Cinematic" },
    { title: "96 (Theme)", artist: "Govind Vasantha", fn: "Bidaai", mood: "Emotional" },
    { title: "Betiyan", artist: "Shelly Khatri Taluja", fn: "Bidaai", mood: "Emotional" },
    { title: "Bidaai", artist: "Warner Music India", fn: "Bidaai", mood: "Emotional" },
    { title: "Maaye Ni", artist: "SonyMusicIndiaVEVO", fn: "Bidaai", mood: "Emotional" },
    { title: "Shagnaa", artist: "Neeti Mohan", fn: "Bidaai", mood: "Emotional" },
  ];

  let mSource = "Wedding Music Library";
  let mCollection = "All tracks";
  let mFn = "All functions";
  let mMood = "All moods";
  let mFavOnly = false;
  let mQuery = "";
  let mActiveIdx = 0;
  let mPlaying = false;
  let mAutoNext = true;
  let mAudio = null;
  let mProgress = 0;
  let mTimer = null;
  let mPage = 0;
  let fullCatalog = null;
  let fullCatalogLoading = false;

  function ensureFullCatalog(onReady) {
    if (fullCatalog || fullCatalogLoading) return;
    fullCatalogLoading = true;
    fetch("./music-catalog.json")
      .then((r) => (r.ok ? r.json() : null))
      .then((arr) => {
        if (Array.isArray(arr) && arr.length) {
          fullCatalog = arr.map((x) => ({
            title: x.t,
            artist: x.a,
            fn: x.c,
            link: x.l,
            source: x.s,
            mood: x.m,
          }));
          if (onReady) onReady();
        }
      })
      .catch(() => {})
      .finally(() => { fullCatalogLoading = false; });
  }

  function songsForSource(src) {
    const custom = (extra.customSongs || []).map((s) => ({ ...s, source: -1 }));
    if (src === "My library") return custom;
    const base = fullCatalog || CATALOG_SONGS.map((s) => ({ ...s, source: 0 }));
    if (src === "Wedding Music Library") return [...custom, ...base.filter((s) => (s.source ?? 0) === 0)];
    if (src === "WedLibrary Directory") return [...base.filter((s) => s.source === 1)];
    if (src === "Satish Songs") return [...base.filter((s) => s.source === 2)];
    return [...custom, ...base];
  }

  function functionsForList(list) {
    const seen = new Set();
    list.forEach((s) => { if (s.fn) seen.add(s.fn); });
    return ["All functions", ...Array.from(seen).sort()];
  }

  /* Real album artwork + 30s HQ audio preview via public iTunes Search API (cached in localStorage) */
  let itunesCache = {};
  try {
    itunesCache = JSON.parse(localStorage.getItem("avidius_itunes_cache_v1") || "{}");
  } catch (_) {}
  const itunesInflight = new Set();

  function cacheKey(sg) {
    return `${sg.title}|${sg.artist || ""}`.toLowerCase();
  }

  function fetchTrackMedia(sg, onDone) {
    const key = cacheKey(sg);
    if (itunesCache[key] || itunesInflight.has(key)) return;
    itunesInflight.add(key);
    const q = encodeURIComponent(`${sg.title} ${sg.artist || ""}`.trim());
    fetch(`https://itunes.apple.com/search?term=${q}&media=music&limit=1`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        const hit = data?.results?.[0];
        itunesCache[key] = hit
          ? {
              art: (hit.artworkUrl100 || "").replace("100x100bb", "400x400bb"),
              preview: hit.previewUrl || "",
            }
          : { art: "", preview: "" };
        try {
          localStorage.setItem("avidius_itunes_cache_v1", JSON.stringify(itunesCache));
        } catch (_) {}
        if (onDone) onDone(itunesCache[key]);
      })
      .catch(() => {
        itunesCache[key] = { art: "", preview: "" };
      })
      .finally(() => itunesInflight.delete(key));
  }

  function getArt(sg) {
    if (!sg) return "";
    return itunesCache[cacheKey(sg)]?.art || "";
  }
  function getPreview(sg) {
    if (!sg) return "";
    return itunesCache[cacheKey(sg)]?.preview || "";
  }

  function stopMockTimer() {
    clearInterval(mTimer);
    mTimer = null;
  }
  function ytUrl(sg) {
    return `https://www.youtube.com/results?search_query=${encodeURIComponent(`${sg.title} ${sg.artist || ""} song`)}`;
  }

  function loadExtra() {
    try {
      const saved = JSON.parse(localStorage.getItem("avidius_extra_v1") || "null");
      if (saved && typeof saved === "object") {
        return {
          ...DEFAULT_DATA,
          ...saved,
          settings: { ...DEFAULT_DATA.settings, ...(saved.settings || {}) },
        };
      }
    } catch (_) {}
    return structuredClone(DEFAULT_DATA);
  }

  const extra = loadExtra();
  window.AvidiusExtra = extra;

  function saveExtra() {
    try {
      localStorage.setItem("avidius_extra_v1", JSON.stringify(extra));
    } catch (_) {}
    if (window.AvidiusCloud && window.AvidiusCloud.getCurrentUser()) {
      window.AvidiusCloud.saveCloudState({ extra }).catch(() => {});
    }
  }

  function safe(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
  function inr(n) {
    return "₹" + Number(n || 0).toLocaleString("en-IN");
  }
  function notify(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(window.__modToastT);
    window.__modToastT = setTimeout(() => el.classList.remove("show"), 2000);
  }

  /* Render focused module directly INSIDE #viewContainer (NO separate popup modal!) */
  function openSuiteModal(activeSection = "revisions", solo = false) {
    const view = document.getElementById("viewContainer");
    const lxi = document.getElementById("lxiOverlay");
    const crud = document.getElementById("crudModal");
    if (!view) return;
    if (crud) crud.hidden = true;
    if (lxi) { lxi.hidden = true; lxi.classList.remove("is-fs"); }
    view.hidden = false;

    const sections = [
      ["revisions", "Revisions"],
      ["inquiries", "Inquiries"],
      ["studios", "Studios"],
      ["expenses", "Expenses"],
      ["reports", "Reports"],
      ["production", "Production"],
      ["finance", "Personal Finance"],
      ["soundtrack", "Soundtrack"],
      ["samples", "Sample Reels"],
      ["trash", "Trash"],
      ["settings", "Settings"],
    ];

    const soloTitles = {
      soundtrack: ["Music Library", "Curated tracks by wedding function and mood."],
      samples: ["Private Sample Reels", "NDA-safe unlisted YouTube, Vimeo & Drive links for 1-click WhatsApp sharing."],
      inquiries: ["Inquiries", "Leads pipeline and WhatsApp follow-ups."],
      studios: ["Studios", "Partner studio directory and rate notes."],
      expenses: ["Expenses", "Business and reimbursable studio costs."],
      revisions: ["Revisions", "Open corrections and Premiere checklist."],
      reports: ["Reports", "Season revenue, cashflow and targets."],
      production: ["Production Desk", "Storage locations, GB sizes, backup & hours."],
      finance: ["Personal Finance", "Private income, spending, cards and OTT tracker."],
      settings: ["Settings", "Studio details, UPI ID, backups and trash."],
    };

    function render(sec) {
      const [hTitle, hSub] = soloTitles[sec] || ["Studio Workspace", "All AVIDIUS tools."];
      const nav = solo
        ? ""
        : `<div class="suite-tabs">${sections
            .map(
              ([id, lbl]) =>
                `<button type="button" class="pill ${id === sec ? "active" : ""}" data-suite-tab="${id}">${lbl}${id === "trash" && extra.trash.length ? ` (${extra.trash.length})` : ""}</button>`
            )
            .join("")}</div>`;

      let body = "";
      if (sec === "revisions") {
        const openCount = extra.revisions.filter((r) => !r.resolved).length;
        body = `
          <div class="suite-bar">
            <span>${openCount} open · ${extra.revisions.length - openCount} resolved</span>
            <div style="display:flex;gap:8px">
              <button type="button" class="np-manual-btn" id="revExportPremiere">Export for Premiere</button>
              <button type="button" class="np-manual-btn" id="revAddBtn">+ New revision</button>
            </div>
          </div>
          <div class="suite-list">
            ${extra.revisions
              .map(
                (r) => `
              <div class="suite-card">
                <div class="suite-card-head">
                  <div><strong>${safe(r.project)}</strong><small>Due ${safe(r.due)} · ${safe(r.priority)}</small></div>
                  <div style="display:flex;gap:6px">
                    <button type="button" class="tile-run" data-rev-toggle="${r.id}">${r.resolved ? "Reopen" : "Resolve"}</button>
                    <button type="button" class="np-manual-btn" data-rev-del="${r.id}">Trash</button>
                  </div>
                </div>
                <div class="suite-checks">
                  ${r.items
                    .map(
                      (c) => `<label class="np-fn" style="width:100%"><input type="checkbox" data-rev-chk="${r.id}:${c.id}" ${c.done ? "checked" : ""}/>${safe(c.text)}</label>`
                    )
                    .join("")}
                </div>
              </div>`
              )
              .join("") || `<div class="suite-empty">No revisions yet.</div>`}
          </div>`;
      } else if (sec === "inquiries") {
        body = `
          <div class="suite-bar">
            <span>${extra.inquiries.length} inquiries in pipeline</span>
            <button type="button" class="np-manual-btn" id="inqAddBtn">+ Add inquiry</button>
          </div>
          <div class="suite-list">
            ${extra.inquiries
              .map(
                (q) => `
              <div class="ledger-row" style="grid-template-columns:1.4fr 0.8fr 0.8fr auto">
                <div><strong>${safe(q.name)}</strong><small style="display:block;color:var(--ink-dim)">${safe(q.services)} · Follow-up ${safe(q.followUp)}</small></div>
                <strong>${inr(q.budget)}</strong>
                <span class="chip">${safe(q.stage)}</span>
                <div style="display:flex;gap:6px">
                  <button type="button" class="tile-run" data-inq-wa="${q.id}">WhatsApp</button>
                  <button type="button" class="np-manual-btn" data-inq-del="${q.id}">Trash</button>
                </div>
              </div>`
              )
              .join("") || `<div class="suite-empty">No inquiries yet.</div>`}
          </div>`;
      } else if (sec === "studios") {
        body = `
          <div class="suite-bar">
            <span>${extra.studios.length} partner studios</span>
            <button type="button" class="np-manual-btn" id="stAddBtn">+ Add studio</button>
          </div>
          <div class="suite-list">
            ${extra.studios
              .map(
                (st) => `
              <div class="ledger-row" style="grid-template-columns:1.3fr 1fr auto">
                <div><strong>${safe(st.name)}</strong><small style="display:block;color:var(--ink-dim)">${safe(st.city)}</small></div>
                <span class="muted">${safe(st.rateNote)}</span>
                <button type="button" class="np-manual-btn" data-st-del="${st.id}">Trash</button>
              </div>`
              )
              .join("") || `<div class="suite-empty">No studios yet.</div>`}
          </div>`;
      } else if (sec === "expenses") {
        const tot = extra.expenses.reduce((s, e) => s + Number(e.amount || 0), 0);
        const reimb = extra.expenses.filter((e) => e.category === "Reimbursable").reduce((s, e) => s + Number(e.amount || 0), 0);
        body = `
          <div class="suite-bar">
            <span>Total ${inr(tot)} · Reimbursable ${inr(reimb)}</span>
            <div style="display:flex;gap:8px">
              <button type="button" class="np-manual-btn" id="csvExportBtn">Export CSV</button>
              <button type="button" class="np-manual-btn" id="exAddBtn">+ Add expense</button>
            </div>
          </div>
          <div class="suite-list">
            ${extra.expenses
              .map(
                (e) => `
              <div class="ledger-row" style="grid-template-columns:1.4fr 0.8fr 0.8fr auto">
                <div><strong>${safe(e.title)}</strong><small style="display:block;color:var(--ink-dim)">${safe(e.date)}</small></div>
                <strong>${inr(e.amount)}</strong>
                <span class="chip">${safe(e.category)}</span>
                <button type="button" class="np-manual-btn" data-ex-del="${e.id}">Trash</button>
              </div>`
              )
              .join("") || `<div class="suite-empty">No expenses recorded.</div>`}
          </div>`;
      } else if (sec === "reports") {
        const invs = (window.state?.invoices || []);
        const rec = invs.filter((i) => i.status === "paid").reduce((s, i) => s + Number(i.amount || 0), 0);
        const pend = invs.filter((i) => i.status === "due").reduce((s, i) => s + Number(i.amount || 0), 0);
        const exSum = extra.expenses.reduce((s, e) => s + Number(e.amount || 0), 0);
        const net = rec - exSum;
        const revPct = Math.min(100, Math.round(((rec + pend) / Math.max(1, extra.settings.targetRevenue)) * 100));
        body = `
          <div class="suite-kpi-grid">
            <div class="suite-kpi"><span>Collected</span><strong>${inr(rec)}</strong></div>
            <div class="suite-kpi"><span>Pending dues</span><strong>${inr(pend)}</strong></div>
            <div class="suite-kpi"><span>Expenses</span><strong>${inr(exSum)}</strong></div>
            <div class="suite-kpi"><span>Net cash</span><strong>${inr(net)}</strong></div>
          </div>
          <div class="suite-card" style="margin-top:10px">
            <div class="suite-card-head">
              <strong>Season Revenue Target (${inr(extra.settings.targetRevenue)})</strong>
              <strong>${revPct}%</strong>
            </div>
            <div class="bo-prog-track" style="margin:10px 0 4px"><div class="bo-prog-fill" style="width:${revPct}%"></div></div>
            <small style="color:var(--ink-dim)">Booked: ${inr(rec + pend)} · Target projects: ${extra.settings.targetProjects}</small>
          </div>
          <div style="margin-top:10px;display:flex;justify-content:flex-end">
            <button type="button" class="np-manual-btn" id="csvExportBtn">Export Ledger CSV</button>
          </div>
          <div class="suite-card" style="margin-top:10px">
            <strong style="display:block;font-size:13px;margin-bottom:8px">Year-on-Year Comparison</strong>
            <div class="ledger-list" style="margin-top:0">
              <div class="ledger-row" style="grid-template-columns:1.2fr 0.8fr 0.8fr"><strong>Metric</strong><span class="muted">2025–26</span><strong>2026–27</strong></div>
              <div class="ledger-row" style="grid-template-columns:1.2fr 0.8fr 0.8fr"><span>Booked Value</span><span class="muted">₹3.20L</span><strong>${inr(rec + pend)}</strong></div>
              <div class="ledger-row" style="grid-template-columns:1.2fr 0.8fr 0.8fr"><span>Projects</span><span class="muted">8</span><strong>${(window.state?.projects || []).length}</strong></div>
            </div>
          </div>`;
      } else if (sec === "soundtrack") {
        ensureFullCatalog(() => {
          if (document.querySelector(".st-wrap")) render("soundtrack");
        });
        const libSources = ["My library", "Wedding Music Library", "WedLibrary Directory", "Satish Songs"];
        const collections = ["All tracks", "Favorites", "Project playlists", "Recently played"];
        const allSongs = songsForSource(mSource);
        const fnChips = functionsForList(allSongs);
        if (!fnChips.includes(mFn)) mFn = "All functions";
        const q = mQuery.trim().toLowerCase();
        const shown = allSongs.filter((sg) => {
          if (mFn !== "All functions" && sg.fn !== mFn) return false;
          if (mMood !== "All moods" && sg.mood !== mMood) return false;
          if ((mFavOnly || mCollection === "Favorites") && !extra.favorites.includes(sg.title)) return false;
          if (mCollection === "Recently played" && !(extra.recentSongs || []).includes(sg.title)) return false;
          if (mCollection === "Project playlists" && !Object.values(extra.projectPlaylists || {}).flat().includes(sg.title)) return false;
          if (q && !`${sg.title} ${sg.artist} ${sg.fn} ${sg.mood}`.toLowerCase().includes(q)) return false;
          return true;
        });
        if (mActiveIdx >= shown.length) mActiveIdx = 0;
        const now = shown[mActiveIdx] || null;
        const savedYt = now ? (extra.songYtUrls?.[now.title] || now.url || "") : "";
        const vidId = getYtId(savedYt);
        const nowDt = new Date();
        const dateStr = nowDt.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" }) + " · IST";
        const timeStr = nowDt.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: false });
        const pageSize = 8;
        const totalPages = Math.max(1, Math.ceil(shown.length / pageSize));
        if (mPage >= totalPages) mPage = 0;
        const pageItems = shown.slice(mPage * pageSize, mPage * pageSize + pageSize);

        body = `
          <div class="st-wrap">
            <!-- Top Filter Panel (4 Clean Rows matching screenshot) -->
            <div class="st-top-panel">
              <div class="st-row">
                <span class="st-lbl">Music libraries</span>
                <div class="ms-sources" style="flex:1">
                  ${libSources.map((src) => `<button type="button" class="ms-src-btn ${src === mSource ? "active" : ""}" data-msrc="${safe(src)}">${safe(src)}</button>`).join("")}
                </div>
              </div>
              <div class="st-row">
                <span class="st-lbl">Collections</span>
                ${collections.map((c) => `<button type="button" class="pill ${c === mCollection ? "active" : ""}" data-mcol="${safe(c)}">${safe(c)}</button>`).join("")}
              </div>
              <div class="st-row">
                <input type="text" id="mSearchInp" value="${safe(mQuery)}" placeholder="Search song, artist or function..." style="flex:1;min-width:200px;height:36px" />
                <select id="mMoodSel" style="width:140px;height:36px">
                  ${CATALOG_MOODS.map((m) => `<option value="${m}" ${m === mMood ? "selected" : ""}>${m}</option>`).join("")}
                </select>
              </div>
              <div class="st-row st-fn-scroll">
                <span class="st-lbl">Functions · ${Math.max(0, fnChips.length - 1)}</span>
                ${fnChips.map((f) => `<button type="button" class="pill ${f === mFn ? "active" : ""}" data-mfn="${safe(f)}">${safe(f)}</button>`).join("")}
              </div>
            </div>

            <!-- Main 2-Column Stage -->
            <div class="st-main">
              <div class="st-left">
                <!-- Hero Scenic Player / Inline YouTube Stage -->
                <div class="st-hero" style="${now && getArt(now) ? `background-image:url('${getArt(now)}')` : ""}">
                  ${
                    vidId && mPlaying
                      ? `<iframe src="https://www.youtube-nocookie.com/embed/${vidId}?autoplay=1&rel=0" title="${safe(now.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`
                      : `<div class="st-clock"><small>${dateStr}</small><strong>${timeStr}</strong></div>
                         ${
                           now
                             ? `<div class="st-float-player">
                                 <div class="st-art" style="${getArt(now) ? `background-image:url('${getArt(now)}');background-size:cover;background-position:center;color:transparent` : ""}">${safe(now.title.slice(0, 1))}</div>
                                 <div class="st-fp-meta">
                                   <strong>${safe(now.title)}</strong>
                                   <small>${safe(now.artist || "")} · ${mPlaying ? "Playing" : getPreview(now) ? "Preview ready" : "Ready to play"}</small>
                                 </div>
                                 <div class="m-controls">
                                   <button type="button" class="m-cbtn" id="mPrevBtn" title="Previous">‹</button>
                                   <button type="button" class="m-cbtn primary" id="mPlayBtn" title="Play / Pause">${mPlaying ? "❚❚" : "▶"}</button>
                                   <button type="button" class="m-cbtn" id="mNextBtn" title="Next">›</button>
                                 </div>
                                 <button type="button" class="pill" id="mAddLibQuick">+ My library</button>
                               </div>`
                             : ""
                         }`
                  }
                </div>

                <!-- Action Pills Row -->
                ${
                  now
                    ? `<div class="st-actions">
                        <button type="button" class="st-act ${extra.favorites.includes(now.title) ? "active" : ""}" data-fav-song="${safe(now.title)}">${extra.favorites.includes(now.title) ? "♥ Favorited" : "♡ Favorite"}</button>
                        <button type="button" class="st-act" id="mLinkProjBtn">+ Project playlist</button>
                        <button type="button" class="st-act" id="mNotesBtn">Editor notes</button>
                        <button type="button" class="st-act" id="mCopyLinkBtn">Copy link</button>
                        <button type="button" class="st-act" id="mSetYtBtn">${vidId ? "Change YouTube" : "Add YouTube link"}</button>
                        <a class="st-act" href="${ytUrl(now)}" target="_blank" rel="noopener">Find on YouTube ↗</a>
                        <button type="button" class="st-act" id="mAddSongBtn">+ Add MP3 / Song</button>
                      </div>`
                    : ""
                }

                <!-- Top Tracks 4-Col Grid -->
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
                    <strong style="font-size:13px">Top tracks</strong>
                    <span style="font-size:11px;color:var(--ink-dim)">${shown.length} tracks</span>
                  </div>
                  <div class="st-top-tracks">
                    ${shown
                      .slice(0, 4)
                      .map(
                        (sg, i) => `
                      <button type="button" class="st-tcard" data-play-idx="${i}">
                        <div class="st-tcard-art" style="${getArt(sg) ? `background-image:url('${getArt(sg)}');background-size:cover;background-position:center;color:transparent` : ""}">${safe(sg.title.slice(0, 2))}</div>
                        <strong>${safe(sg.title)}</strong>
                        <small>${safe(sg.artist || sg.fn)}</small>
                      </button>`
                      )
                      .join("")}
                  </div>
                </div>
              </div>

              <!-- Right UP NEXT Playlist -->
              <aside class="st-playlist">
                <div style="display:flex;justify-content:space-between;align-items:baseline">
                  <div>
                    <small style="display:block;font-size:10px;color:var(--ink-dim);letter-spacing:0.06em">UP NEXT</small>
                    <strong style="font-size:17px;font-weight:500">Playlist</strong>
                  </div>
                  <span style="font-size:11px;color:var(--ink-dim)">${shown.length} tracks</span>
                </div>
                <label style="font-size:11px;color:var(--ink-muted);display:inline-flex;align-items:center;gap:6px">
                  <input type="checkbox" id="mAutoNextChk" ${mAutoNext ? "checked" : ""}/>Auto next
                </label>
                <div class="st-pl-list">
                  ${pageItems
                    .map((sg, localIdx) => {
                      const realIdx = mPage * pageSize + localIdx;
                      const isActive = realIdx === mActiveIdx;
                      return `<div class="st-pl-row ${isActive ? "active" : ""}" data-play-idx="${realIdx}">
                        <div class="st-pl-thumb" style="${getArt(sg) ? `background-image:url('${getArt(sg)}');background-size:cover;background-position:center;color:transparent` : ""}">${safe(sg.title.slice(0, 1))}</div>
                        <div style="min-width:0"><strong>${safe(sg.title)}</strong><small>${safe(sg.artist || "")}</small></div>
                        <span style="font-size:11px;color:var(--cream)">${isActive && mPlaying ? "❚❚" : "▶"}</span>
                      </div>`;
                    })
                    .join("") || `<div class="suite-empty">No songs match filters.</div>`}
                </div>
                <div style="display:flex;align-items:center;justify-content:center;gap:10px;margin-top:auto;font-size:11px;color:var(--ink-muted)">
                  <button type="button" class="m-cbtn" style="width:28px;height:28px" id="mPagePrev">‹</button>
                  <span>${mPage + 1} / ${totalPages}</span>
                  <button type="button" class="m-cbtn" style="width:28px;height:28px" id="mPageNext">›</button>
                </div>
              </aside>
            </div>
          </div>`;
      } else if (sec === "production") {
        const pd = extra.productionDesk || [];
        const totalGb = pd.reduce((s, x) => s + Number(x.sizeGb || 0), 0);
        const totalHrs = pd.reduce((s, x) => s + Number(x.loggedHrs || 0), 0);
        body = `
          <div class="suite-bar">
            <span>${pd.length} drives tracked · ${totalGb} GB footage · ${totalHrs} hrs logged</span>
            <button type="button" class="np-manual-btn" id="pdAddBtn">+ Add storage entry</button>
          </div>
          <div class="suite-list">
            ${pd
              .map(
                (item) => `<div class="suite-card">
                  <div class="suite-card-head">
                    <div><strong>${safe(item.project)}</strong><small>${safe(item.drive)} → Backup: ${safe(item.backup)} · Keep until ${safe(item.retention)}</small></div>
                    <button type="button" class="tile-run" data-pd-log="${item.id}">+1 hr</button>
                  </div>
                  <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--ink-muted)">
                    <span>${item.sizeGb} GB</span>
                    <span>${item.loggedHrs} / ${item.estHrs} hrs</span>
                  </div>
                  <div class="bo-prog-track" style="margin:6px 0 0"><div class="bo-prog-fill" style="width:${Math.min(100, Math.round((item.loggedHrs / Math.max(1, item.estHrs)) * 100))}%"></div></div>
                </div>`
              )
              .join("")}
          </div>`;
      } else if (sec === "finance") {
        const pf = extra.personalFinance || [];
        const pIn = pf.filter((x) => x.kind === "received").reduce((s, x) => s + Number(x.amount || 0), 0);
        const pOut = pf.filter((x) => x.kind === "spent").reduce((s, x) => s + Number(x.amount || 0), 0);
        body = `
          <div class="suite-kpi-grid" style="margin-bottom:10px">
            <div class="suite-kpi"><span>Received</span><strong>${inr(pIn)}</strong></div>
            <div class="suite-kpi"><span>Spent</span><strong>${inr(pOut)}</strong></div>
            <div class="suite-kpi"><span>Net cash</span><strong>${inr(pIn - pOut)}</strong></div>
            <div class="suite-kpi"><span>Entries</span><strong>${pf.length}</strong></div>
          </div>
          <div class="suite-bar">
            <span>Personal transactions (separate from studio ledger)</span>
            <button type="button" class="np-manual-btn" id="pfAddBtn">+ Add entry</button>
          </div>
          <div class="suite-list">
            ${pf
              .map(
                (x) => `<div class="ledger-row" style="grid-template-columns:1.4fr 0.8fr 0.8fr auto">
                  <strong>${safe(x.title)}</strong>
                  <span class="chip">${safe(x.category)}</span>
                  <strong>${x.kind === "received" ? "+" : "-"}${inr(x.amount)}</strong>
                  <button type="button" class="np-manual-btn" data-pf-del="${x.id}">Remove</button>
                </div>`
              )
              .join("")}
          </div>`;
      } else if (sec === "samples") {
        if (!Array.isArray(extra.sampleReels)) extra.sampleReels = [];
        const cats = ["All", "Short Film", "Full Wedding Film", "Sangeet Edit", "Teaser", "Reels"];
        const curCat = window._avidiusSampleCat || "All";
        const shown = curCat === "All" ? extra.sampleReels : extra.sampleReels.filter((r) => r.cat === curCat);
        const playId = window._avidiusSamplePlayId || "";
        const playItem = extra.sampleReels.find((r) => r.id === playId);
        const playYt = playItem ? getYtId(playItem.url) : "";
        body = `
          <div class="np-grid" style="margin-bottom:12px">
            <div class="np-field"><label>Sample Title</label><input id="srTitle" placeholder="e.g. Royal Courtyard Short Film" /></div>
            <div class="np-field"><label>Category</label>
              <select id="srCat">
                <option value="Short Film">Short Film</option>
                <option value="Full Wedding Film">Full Wedding Film</option>
                <option value="Sangeet Edit">Sangeet Edit</option>
                <option value="Teaser">Teaser</option>
                <option value="Reels">Reels</option>
              </select>
            </div>
            <div class="np-field"><label>Unlisted Link (YouTube / Vimeo / Drive)</label><input id="srUrl" placeholder="https://youtu.be/..." /></div>
            <div class="np-field"><label>NDA Note / Password (optional)</label><input id="srNote" placeholder="e.g. Password: 2027 · Do not repost" /></div>
          </div>
          <div class="suite-bar" style="margin-bottom:12px">
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              ${cats.map((c) => `<button type="button" class="pill ${c === curCat ? "active" : ""}" data-sr-cat="${c}">${c}</button>`).join("")}
            </div>
            <button type="button" class="btn-cream-full" style="width:auto;padding:0 18px" id="srAddBtn">+ Add Sample Reel</button>
          </div>
          ${playYt ? `<div style="position:relative;aspect-ratio:16/9;max-height:320px;width:100%;border-radius:12px;overflow:hidden;margin-bottom:12px;background:#000;border:1px solid rgba(255,255,255,.12)">
            <iframe src="https://www.youtube-nocookie.com/embed/${playYt}?autoplay=1&rel=0" style="width:100%;height:100%;border:0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>
            <button type="button" class="np-manual-btn" id="srCloseVid" style="position:absolute;top:10px;right:10px;height:28px;padding:0 10px">Close ×</button>
          </div>` : ""}
          <div class="suite-list">
            ${shown.map((r) => `
              <div class="ledger-row" style="grid-template-columns:1.3fr 0.7fr auto;gap:10px">
                <div>
                  <strong>${safe(r.title)}</strong>
                  <div style="font-size:11px;color:var(--ink-dim);margin-top:2px">${safe(r.note || "Private unlisted client sample")}</div>
                </div>
                <span class="chip">${safe(r.cat)}</span>
                <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end">
                  <button type="button" class="tile-run" data-sr-play="${r.id}">${getYtId(r.url) ? "Preview" : "Open ↗"}</button>
                  <button type="button" class="np-manual-btn" style="height:28px;padding:0 10px" data-sr-copy="${r.id}">Copy</button>
                  <button type="button" class="np-manual-btn" style="height:28px;padding:0 10px" data-sr-wa="${r.id}">WA Share</button>
                  <button type="button" class="np-manual-btn" style="height:28px;padding:0 10px" data-sr-del="${r.id}">×</button>
                </div>
              </div>`).join("") || `<div class="suite-empty">No private sample reels saved yet. Paste an unlisted YouTube, Vimeo, or Google Drive link above (₹0 Spark hosting cost).</div>`}
          </div>`;
      } else if (sec === "trash") {
        body = `
          <div class="suite-bar">
            <span>${extra.trash.length} deleted items</span>
            ${extra.trash.length ? `<button type="button" class="np-manual-btn" id="emptyTrashBtn">Empty trash</button>` : ""}
          </div>
          <div class="suite-list">
            ${extra.trash
              .map(
                (t, idx) => `
              <div class="ledger-row" style="grid-template-columns:1.4fr 0.7fr auto">
                <strong>${safe(t.label)}</strong>
                <span class="chip">${safe(t.type)}</span>
                <div style="display:flex;gap:6px">
                  <button type="button" class="tile-run" data-restore="${idx}">Restore</button>
                  <button type="button" class="np-manual-btn" data-purge="${idx}">Delete</button>
                </div>
              </div>`
              )
              .join("") || `<div class="suite-empty">Trash is empty.</div>`}
          </div>`;
      } else if (sec === "settings") {
        const s = extra.settings;
        const scDef = {
          mode: localStorage.getItem("avidius_showcase_mode") || "light",
          email: "avidiustudio@gmail.com",
          waNumber: "917772999955",
          phoneDisplay: "+91-7772999955",
          heroSub: "Artisan wedding post-production · Raipur, India",
          maL1: "Crafted",
          maL2: "for timeless",
          maL3: "Indian Weddings",
          maBody: "every wedding film is shaped like a physical print — unhurried pacing, intentional silence, sound-first cuts, and a matte silver-gelatin monochrome grade that feels just as honest twenty years from now.",
          triadL: "Emotion",
          triadM: "Meets",
          triadR: "Cinema",
          pkg1: "Full Wedding Film",
          pkg2: "Short Film",
          pkg3: "Sangeet Edit",
          q1: "Audio levels, pacing, and skin tones come back balanced on the very first draft. It saves our studio days every peak season.",
          q2: "Rare to find a freelance editor who genuinely respects NDA boundaries and delivers quietly without constant follow-ups.",
          q3: "Our Sangeet edits stay clean, rhythmic, and faithful to the live energy — never cluttered with cheap transition packs.",
        };
        let sc = { ...scDef };
        try { sc = { ...scDef, ...(JSON.parse(localStorage.getItem("avidius_showcase_cfg_v1") || "{}")) }; } catch (_) {}
        body = `
          <div class="np-grid">
            <div class="np-field"><label>Company name</label><input id="setCompany" value="${safe(s.companyName)}" /></div>
            <div class="np-field"><label>Owner name</label><input id="setOwner" value="${safe(s.ownerName)}" /></div>
            <div class="np-field"><label>City</label><input id="setCity" value="${safe(s.city)}" /></div>
            <div class="np-field"><label>Phone / WhatsApp</label><input id="setPhone" value="${safe(s.phone)}" /></div>
            <div class="np-field"><label>UPI ID (for billing)</label><input id="setUpi" value="${safe(s.upiId)}" /></div>
            <div class="np-field"><label>Season Revenue Target (₹)</label><input id="setTarget" type="number" value="${Number(s.targetRevenue)}" /></div>
          </div>
          <div class="suite-bar" style="margin-top:12px">
            <div style="display:flex;gap:8px">
              <button type="button" class="np-manual-btn" id="backupNowBtn">Download JSON</button>
              <label class="np-manual-btn" style="display:inline-flex;align-items:center;cursor:pointer">Restore JSON<input type="file" id="restoreJsonInp" accept=".json" style="display:none"/></label>
            </div>
            <button type="button" class="btn-cream-full" style="width:auto;padding:0 20px" id="saveSettingsBtn">Save settings</button>
          </div>

          <div style="margin-top:24px;padding-top:18px;border-top:1px solid rgba(255,255,255,.1)">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px;flex-wrap:wrap">
              <div>
                <h3 style="margin:0;font-size:16px;font-weight:500">Showcase Website Editor</h3>
                <p style="margin:3px 0 0;font-size:12px;color:var(--ink-dim)">Edit text, contact, packages &amp; theme on showcase.html — changes apply instantly on this browser.</p>
              </div>
              <a class="np-manual-btn" href="showcase.html" target="_blank" rel="noopener" style="text-decoration:none;display:inline-flex;align-items:center;height:32px;padding:0 14px">Open Showcase ↗</a>
            </div>
            <div class="np-grid">
              <div class="np-field"><label>Default Theme Mode</label>
                <select id="scMode">
                  <option value="light" ${sc.mode === "light" ? "selected" : ""}>Light (Alabaster)</option>
                  <option value="sumi" ${sc.mode === "sumi" || sc.mode === "dark" ? "selected" : ""}>Dark · Warm Sumi Charcoal (100% B&amp;W)</option>
                  <option value="botanical" ${sc.mode === "botanical" ? "selected" : ""}>Dark · Deep Botanical Forest (100% B&amp;W)</option>
                  <option value="espresso" ${sc.mode === "espresso" ? "selected" : ""}>Dark · Midnight Espresso (100% B&amp;W)</option>
                </select>
              </div>
              <div class="np-field"><label>Contact Email</label><input id="scEmail" value="${safe(sc.email)}" /></div>
              <div class="np-field"><label>WhatsApp Digits (with 91)</label><input id="scWa" value="${safe(sc.waNumber)}" /></div>
              <div class="np-field"><label>Display Phone</label><input id="scPhoneDisp" value="${safe(sc.phoneDisplay)}" /></div>
              <div class="np-field" style="grid-column:1 / -1"><label>Hero Subtitle</label><input id="scHeroSub" value="${safe(sc.heroSub)}" /></div>
              <div class="np-field"><label>Philosophy Line 1</label><input id="scMaL1" value="${safe(sc.maL1)}" /></div>
              <div class="np-field"><label>Philosophy Line 2</label><input id="scMaL2" value="${safe(sc.maL2)}" /></div>
              <div class="np-field"><label>Philosophy Line 3</label><input id="scMaL3" value="${safe(sc.maL3)}" /></div>
              <div class="np-field" style="grid-column:1 / -1"><label>Philosophy Paragraph (after “At AVIDIUS,”)</label><input id="scMaBody" value="${safe(sc.maBody)}" /></div>
              <div class="np-field"><label>Interlude Left Word</label><input id="scTriadL" value="${safe(sc.triadL)}" /></div>
              <div class="np-field"><label>Interlude Center Word</label><input id="scTriadM" value="${safe(sc.triadM)}" /></div>
              <div class="np-field"><label>Interlude Right Word</label><input id="scTriadR" value="${safe(sc.triadR)}" /></div>
              <div class="np-field"><label>Package 1 Title</label><input id="scPkg1" value="${safe(sc.pkg1)}" /></div>
              <div class="np-field"><label>Package 2 Title (Featured)</label><input id="scPkg2" value="${safe(sc.pkg2)}" /></div>
              <div class="np-field"><label>Package 3 Title</label><input id="scPkg3" value="${safe(sc.pkg3)}" /></div>
              <div class="np-field" style="grid-column:1 / -1"><label>Partner Quote 1</label><input id="scQ1" value="${safe(sc.q1)}" /></div>
              <div class="np-field" style="grid-column:1 / -1"><label>Partner Quote 2</label><input id="scQ2" value="${safe(sc.q2)}" /></div>
              <div class="np-field" style="grid-column:1 / -1"><label>Partner Quote 3</label><input id="scQ3" value="${safe(sc.q3)}" /></div>
            </div>
            <div class="suite-bar" style="margin-top:12px">
              <button type="button" class="np-manual-btn" id="resetShowcaseBtn">Reset defaults</button>
              <button type="button" class="btn-cream-full" style="width:auto;padding:0 20px" id="saveShowcaseBtn">Save Showcase</button>
            </div>
          </div>`;
      }

      view.innerHTML =
        sec === "soundtrack"
          ? `<section class="view-header anim" style="--d:10ms">
              <div><h1 class="view-title" style="font-size:28px">${hTitle}<small>${hSub}</small></h1></div>
            </section>
            ${body}`
          : `<section class="view-header anim" style="--d:20ms">
              <div><h1 class="view-title">${hTitle}<small>${hSub}</small></h1></div>
            </section>
            <div class="card" style="flex:1;display:flex;flex-direction:column;gap:10px;min-height:0;overflow:hidden">
              ${nav}
              <div style="flex:1;overflow-y:auto;min-height:0">${body}</div>
            </div>`;
      const form = view;

      /* Nav switches */
      form.querySelectorAll("[data-suite-tab]").forEach((b) =>
        b.addEventListener("click", () => render(b.dataset.suiteTab))
      );

      /* Revisions actions */
      form.querySelectorAll("[data-rev-chk]").forEach((chk) =>
        chk.addEventListener("change", () => {
          const [rid, cid] = chk.dataset.revChk.split(":");
          const r = extra.revisions.find((x) => x.id === rid);
          const c = r?.items.find((x) => x.id === cid);
          if (c) { c.done = chk.checked; saveExtra(); }
        })
      );
      form.querySelectorAll("[data-rev-toggle]").forEach((b) =>
        b.addEventListener("click", () => {
          const r = extra.revisions.find((x) => x.id === b.dataset.revToggle);
          if (r) { r.resolved = !r.resolved; saveExtra(); render("revisions"); }
        })
      );
      form.querySelectorAll("[data-rev-del]").forEach((b) =>
        b.addEventListener("click", () => {
          const idx = extra.revisions.findIndex((x) => x.id === b.dataset.revDel);
          if (idx >= 0) {
            const [item] = extra.revisions.splice(idx, 1);
            extra.trash.unshift({ type: "Revision", label: item.project, data: item });
            saveExtra(); render("revisions"); notify("Moved to Trash");
          }
        })
      );
      document.getElementById("revAddBtn")?.addEventListener("click", () => {
        const proj = prompt("Project name for revision:");
        if (!proj) return;
        const note = prompt("First correction note:") || "Review timeline cut";
        extra.revisions.unshift({
          id: "rev" + Date.now(),
          project: proj.trim(),
          priority: "High",
          due: "Soon",
          resolved: false,
          items: [{ id: "c" + Date.now(), text: note.trim(), done: false }],
        });
        saveExtra(); render("revisions"); notify("Revision added");
      });
      document.getElementById("revExportPremiere")?.addEventListener("click", () => {
        const txt = extra.revisions
          .map((r) => `=== ${r.project} (${r.priority}) ===\n` + r.items.map((c) => `[${c.done ? "x" : " "}] ${c.text}`).join("\n"))
          .join("\n\n");
        navigator.clipboard?.writeText(txt).catch(() => {});
        notify("Copied Premiere checklist");
      });

      /* Personal Finance actions */
      document.getElementById("pfAddBtn")?.addEventListener("click", () => {
        const title = prompt("Description (e.g. Fuel, OTT, Draw):");
        if (!title) return;
        const amount = Number(prompt("Amount (INR):") || 0);
        const kind = confirm("Is this Received income? OK = Received, Cancel = Spent") ? "received" : "spent";
        const category = prompt("Category (e.g. Income, OTT, Cards, Home):") || "General";
        if (!Array.isArray(extra.personalFinance)) extra.personalFinance = [];
        extra.personalFinance.unshift({ id: "pf" + Date.now(), title: title.trim(), amount, kind, category: category.trim() });
        saveExtra();
        render("finance");
        notify("Personal finance entry added");
      });
      form.querySelectorAll("[data-pf-del]").forEach((b) =>
        b.addEventListener("click", () => {
          extra.personalFinance = (extra.personalFinance || []).filter((x) => x.id !== b.dataset.pfDel);
          saveExtra();
          render("finance");
        })
      );

      /* Production Desk actions */
      document.getElementById("pdAddBtn")?.addEventListener("click", () => {
        const project = prompt("Project name:");
        if (!project) return;
        const drive = prompt("Primary drive / location:") || "RAID-A";
        const backup = prompt("Backup location:") || "Cloud + HDD";
        const sizeGb = Number(prompt("Footage size (GB):") || 80);
        const estHrs = Number(prompt("Estimated editing hours:") || 16);
        if (!Array.isArray(extra.productionDesk)) extra.productionDesk = [];
        extra.productionDesk.unshift({
          id: "pd" + Date.now(),
          project: project.trim(),
          drive: drive.trim(),
          backup: backup.trim(),
          sizeGb,
          estHrs,
          loggedHrs: 0,
          retention: "90 days",
        });
        saveExtra();
        render("production");
        notify("Storage entry added");
      });
      form.querySelectorAll("[data-pd-log]").forEach((b) =>
        b.addEventListener("click", () => {
          const it = (extra.productionDesk || []).find((x) => x.id === b.dataset.pdLog);
          if (!it) return;
          it.loggedHrs = Number(it.loggedHrs || 0) + 1;
          saveExtra();
          render("production");
          notify(`Logged +1 hr on ${it.project}`);
        })
      );

      /* Soundtrack: link song to Project playlist */
      document.getElementById("mLinkProjBtn")?.addEventListener("click", () => {
        const sg = getShownSongs()[mActiveIdx];
        if (!sg) return;
        const pList = window.state?.projects || [];
        const pName = prompt(
          `Link "${sg.title}" to project:\n` + pList.map((p) => p.name).join(", "),
          pList[0]?.name || "Sharma & Verma"
        );
        if (!pName) return;
        if (!extra.projectPlaylists) extra.projectPlaylists = {};
        if (!Array.isArray(extra.projectPlaylists[pName])) extra.projectPlaylists[pName] = [];
        if (!extra.projectPlaylists[pName].includes(sg.title)) extra.projectPlaylists[pName].push(sg.title);
        saveExtra();
        notify(`Added to ${pName} playlist`);
      });

      /* Track Recently played whenever startPlay runs */
      function recordRecent(title) {
        if (!title) return;
        if (!Array.isArray(extra.recentSongs)) extra.recentSongs = [];
        extra.recentSongs = [title, ...extra.recentSongs.filter((t) => t !== title)].slice(0, 25);
        saveExtra();
      }
      window.__avidiusRecordRecent = recordRecent;

      /* Inquiries actions */
      document.getElementById("inqAddBtn")?.addEventListener("click", () => {
        const name = prompt("Couple / Client name:");
        if (!name) return;
        const budget = Number(prompt("Estimated budget (INR):") || 50000);
        extra.inquiries.unshift({
          id: "inq" + Date.now(),
          name: name.trim(),
          phone: "",
          services: "Wedding Film",
          budget,
          stage: "New",
          followUp: "Tomorrow",
        });
        saveExtra(); render("inquiries"); notify("Inquiry added");
      });
      form.querySelectorAll("[data-inq-wa]").forEach((b) =>
        b.addEventListener("click", () => {
          const q = extra.inquiries.find((x) => x.id === b.dataset.inqWa);
          if (!q) return;
          const msg = `Hi ${q.name}, thank you for contacting ${extra.settings.companyName}. Package estimate for ${q.services}: ${inr(q.budget)}.`;
          navigator.clipboard?.writeText(msg).catch(() => {});
          notify("WhatsApp draft copied");
        })
      );
      form.querySelectorAll("[data-inq-del]").forEach((b) =>
        b.addEventListener("click", () => {
          const idx = extra.inquiries.findIndex((x) => x.id === b.dataset.inqDel);
          if (idx >= 0) {
            const [item] = extra.inquiries.splice(idx, 1);
            extra.trash.unshift({ type: "Inquiry", label: item.name, data: item });
            saveExtra(); render("inquiries"); notify("Moved to Trash");
          }
        })
      );

      /* Studios actions */
      document.getElementById("stAddBtn")?.addEventListener("click", () => {
        const name = prompt("Partner studio name:");
        if (!name) return;
        const city = prompt("City:") || "Raipur";
        extra.studios.push({ id: "st" + Date.now(), name: name.trim(), city: city.trim(), rateNote: "Custom rate" });
        saveExtra(); render("studios"); notify("Studio added");
      });
      form.querySelectorAll("[data-st-del]").forEach((b) =>
        b.addEventListener("click", () => {
          const idx = extra.studios.findIndex((x) => x.id === b.dataset.stDel);
          if (idx >= 0) {
            const [item] = extra.studios.splice(idx, 1);
            extra.trash.unshift({ type: "Studio", label: item.name, data: item });
            saveExtra(); render("studios"); notify("Moved to Trash");
          }
        })
      );

      /* Expenses actions */
      document.getElementById("exAddBtn")?.addEventListener("click", () => {
        const t = prompt("Expense description:");
        if (!t) return;
        const amt = Number(prompt("Amount (INR):") || 0);
        const cat = confirm("Is this Reimbursable (charged to studio)? OK = Yes, Cancel = Business cost") ? "Reimbursable" : "Business";
        extra.expenses.unshift({ id: "ex" + Date.now(), title: t.trim(), amount: amt, category: cat, date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short" }) });
        saveExtra(); render("expenses"); notify("Expense added");
      });
      form.querySelectorAll("[data-ex-del]").forEach((b) =>
        b.addEventListener("click", () => {
          const idx = extra.expenses.findIndex((x) => x.id === b.dataset.exDel);
          if (idx >= 0) {
            const [item] = extra.expenses.splice(idx, 1);
            extra.trash.unshift({ type: "Expense", label: item.title, data: item });
            saveExtra(); render("expenses"); notify("Moved to Trash");
          }
        })
      );

      /* CSV Export */
      document.getElementById("csvExportBtn")?.addEventListener("click", () => {
        const rows = [["Type", "Title", "Amount", "Category/Status"]];
        extra.expenses.forEach((e) => rows.push(["Expense", e.title, e.amount, e.category]));
        const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
        const blob = new Blob([csv], { type: "text/csv" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `avidius-ledger-${new Date().toISOString().slice(0, 10)}.csv`;
        a.click();
        notify("CSV exported");
      });

      /* Soundtrack player, filters, favorites & add song */
      function getShownSongs() {
        const all = songsForSource(mSource);
        const q = mQuery.trim().toLowerCase();
        return all.filter((sg) => {
          if (mFn !== "All functions" && sg.fn !== mFn) return false;
          if (mMood !== "All moods" && sg.mood !== mMood) return false;
          if ((mFavOnly || mCollection === "Favorites") && !extra.favorites.includes(sg.title)) return false;
          if (mCollection === "Recently played" && !(extra.recentSongs || []).includes(sg.title)) return false;
          if (mCollection === "Project playlists" && !Object.values(extra.projectPlaylists || {}).flat().includes(sg.title)) return false;
          if (q && !`${sg.title} ${sg.artist} ${sg.fn} ${sg.mood}`.toLowerCase().includes(q)) return false;
          return true;
        });
      }
      function startPlay() {
        const list = getShownSongs();
        const sg = list[mActiveIdx];
        if (!sg) return;
        if (window.__avidiusRecordRecent) window.__avidiusRecordRecent(sg.title);
        mPlaying = true;
        stopMockTimer();
        if (mAudio) { mAudio.pause(); mAudio = null; }
        const audioSrc = sg.url || getPreview(sg);
        const savedYt = extra.songYtUrls?.[sg.title] || "";
        if (getYtId(savedYt)) {
          render("soundtrack");
          return;
        }
        if (audioSrc) {
          mAudio = new Audio(audioSrc);
          mAudio.play().catch(() => {});
          mAudio.ontimeupdate = () => {
            if (!mAudio || !mAudio.duration) return;
            mProgress = Math.min(100, (mAudio.currentTime / mAudio.duration) * 100);
          };
          mAudio.onended = () => {
            if (mAutoNext && list.length > 1) { mActiveIdx = (mActiveIdx + 1) % list.length; mProgress = 0; startPlay(); }
            else { mPlaying = false; render("soundtrack"); }
          };
        } else {
          /* Fetch real iTunes 30s preview & start immediately */
          fetchTrackMedia(sg, (res) => {
            if (res?.preview && mPlaying && getShownSongs()[mActiveIdx]?.title === sg.title) {
              mAudio = new Audio(res.preview);
              mAudio.play().catch(() => {});
              mAudio.onended = () => {
                if (mAutoNext && list.length > 1) { mActiveIdx = (mActiveIdx + 1) % list.length; mProgress = 0; startPlay(); }
                else { mPlaying = false; render("soundtrack"); }
              };
            }
          });
        }
        render("soundtrack");
      }

      /* Hydrate visible album covers automatically (cached after first fetch) */
      if (sec === "soundtrack") {
        let needsRefresh = false;
        getShownSongs()
          .slice(mPage * 8, mPage * 8 + 8)
          .forEach((sg) => {
            if (!itunesCache[cacheKey(sg)]) {
              fetchTrackMedia(sg, () => {
                if (!needsRefresh) {
                  needsRefresh = true;
                  setTimeout(() => {
                    if (document.querySelector(".st-wrap")) render("soundtrack");
                  }, 180);
                }
              });
            }
          });
      }
      form.querySelectorAll("[data-play-idx]").forEach((row) =>
        row.addEventListener("click", (ev) => {
          if (ev.target.closest("[data-fav-song]")) return;
          mActiveIdx = Number(row.dataset.playIdx);
          mProgress = 0;
          startPlay();
        })
      );
      document.getElementById("mPlayBtn")?.addEventListener("click", () => {
        if (mPlaying) {
          mPlaying = false;
          stopMockTimer();
          if (mAudio) mAudio.pause();
          render("soundtrack");
        } else {
          startPlay();
        }
      });
      document.getElementById("mPrevBtn")?.addEventListener("click", () => {
        const list = getShownSongs();
        if (!list.length) return;
        mActiveIdx = (mActiveIdx - 1 + list.length) % list.length;
        mProgress = 0;
        startPlay();
      });
      document.getElementById("mNextBtn")?.addEventListener("click", () => {
        const list = getShownSongs();
        if (!list.length) return;
        mActiveIdx = (mActiveIdx + 1) % list.length;
        mProgress = 0;
        startPlay();
      });
      document.getElementById("mAutoNextChk")?.addEventListener("change", (ev) => {
        mAutoNext = ev.target.checked;
      });
      document.getElementById("mCopyLinkBtn")?.addEventListener("click", () => {
        const sg = getShownSongs()[mActiveIdx];
        if (!sg) return;
        navigator.clipboard?.writeText(ytUrl(sg)).catch(() => {});
        notify("YouTube link copied");
      });
      form.querySelectorAll("[data-mcol]").forEach((b) =>
        b.addEventListener("click", () => { mCollection = b.dataset.mcol; mFavOnly = mCollection === "Favorites"; mPage = 0; mActiveIdx = 0; render("soundtrack"); })
      );
      document.getElementById("mPagePrev")?.addEventListener("click", () => { mPage = Math.max(0, mPage - 1); render("soundtrack"); });
      document.getElementById("mPageNext")?.addEventListener("click", () => { mPage += 1; render("soundtrack"); });
      document.getElementById("mAddLibQuick")?.addEventListener("click", () => {
        const sg = getShownSongs()[mActiveIdx];
        if (!sg) return;
        if (!Array.isArray(extra.customSongs)) extra.customSongs = [];
        if (!extra.customSongs.some((x) => x.title === sg.title)) extra.customSongs.unshift({ ...sg });
        saveExtra();
        notify("Added to My library");
      });
      document.getElementById("mNotesBtn")?.addEventListener("click", () => {
        const sg = getShownSongs()[mActiveIdx];
        if (!sg) return;
        const curr = extra.songNotes?.[sg.title] || "";
        const next = prompt(`Editor notes for ${sg.title}:`, curr);
        if (next === null) return;
        if (!extra.songNotes) extra.songNotes = {};
        extra.songNotes[sg.title] = next;
        saveExtra();
        notify("Notes saved");
      });
      document.getElementById("mSetYtBtn")?.addEventListener("click", () => {
        const sg = getShownSongs()[mActiveIdx];
        if (!sg) return;
        const raw = prompt(`Paste YouTube URL for "${sg.title}":`, extra.songYtUrls?.[sg.title] || "");
        if (!raw) return;
        if (!getYtId(raw)) { notify("Invalid YouTube link"); return; }
        if (!extra.songYtUrls) extra.songYtUrls = {};
        extra.songYtUrls[sg.title] = raw.trim();
        mPlaying = true;
        saveExtra();
        render("soundtrack");
        notify("Playing inline from YouTube");
      });
      form.querySelectorAll("[data-msrc]").forEach((b) =>
        b.addEventListener("click", () => { mSource = b.dataset.msrc; mActiveIdx = 0; render("soundtrack"); })
      );
      form.querySelectorAll("[data-mfn]").forEach((b) =>
        b.addEventListener("click", () => { mFavOnly = false; mFn = b.dataset.mfn; mActiveIdx = 0; render("soundtrack"); })
      );
      document.getElementById("msYtSaveBtn")?.addEventListener("click", () => {
        const sg = getShownSongs()[mActiveIdx];
        const raw = (document.getElementById("msYtInp")?.value || "").trim();
        if (!sg || !raw) return;
        const vid = getYtId(raw);
        if (!vid) {
          notify("Paste a valid YouTube link");
          return;
        }
        if (!extra.songYtUrls) extra.songYtUrls = {};
        extra.songYtUrls[sg.title] = raw;
        saveExtra();
        render("soundtrack");
        notify("YouTube video ready inline");
      });
      document.getElementById("msNoteArea")?.addEventListener("input", (ev) => {
        const sg = getShownSongs()[mActiveIdx];
        if (!sg) return;
        if (!extra.songNotes) extra.songNotes = {};
        extra.songNotes[sg.title] = ev.target.value;
        saveExtra();
      });
      document.getElementById("mMoodSel")?.addEventListener("change", (ev) => {
        mMood = ev.target.value;
        mActiveIdx = 0;
        render("soundtrack");
      });
      document.getElementById("mFavToggle")?.addEventListener("click", () => {
        mFavOnly = !mFavOnly;
        mActiveIdx = 0;
        render("soundtrack");
      });
      let mSearchT;
      document.getElementById("mSearchInp")?.addEventListener("input", (ev) => {
        mQuery = ev.target.value;
        clearTimeout(mSearchT);
        mSearchT = setTimeout(() => { mActiveIdx = 0; render("soundtrack"); }, 180);
      });
      document.getElementById("mAddSongBtn")?.addEventListener("click", () => {
        const t = prompt("Song title:");
        if (!t) return;
        const artist = prompt("Artist:") || "Custom Track";
        const fn = mFn !== "All functions" ? mFn : (prompt("Wedding function (e.g. Varmala, Sangeet):") || "Wedding");
        const mood = mMood !== "All moods" ? mMood : "Romantic";
        const url = prompt("Optional MP3 URL (leave blank for YouTube preview):") || "";
        if (!Array.isArray(extra.customSongs)) extra.customSongs = [];
        extra.customSongs.unshift({ title: t.trim(), artist: artist.trim(), fn: fn.trim(), mood, url: url.trim() });
        saveExtra();
        mActiveIdx = 0;
        render("soundtrack");
        notify("Song added");
      });
      form.querySelectorAll("[data-fav-song]").forEach((b) =>
        b.addEventListener("click", (ev) => {
          ev.stopPropagation();
          const title = b.dataset.favSong;
          const i = extra.favorites.indexOf(title);
          if (i >= 0) extra.favorites.splice(i, 1);
          else extra.favorites.push(title);
          saveExtra(); render("soundtrack");
        })
      );

      /* Trash restore / purge */
      form.querySelectorAll("[data-restore]").forEach((b) =>
        b.addEventListener("click", () => {
          const idx = Number(b.dataset.restore);
          const [it] = extra.trash.splice(idx, 1);
          if (!it) return;
          if (it.type === "Revision") extra.revisions.unshift(it.data);
          if (it.type === "Inquiry") extra.inquiries.unshift(it.data);
          if (it.type === "Studio") extra.studios.unshift(it.data);
          if (it.type === "Expense") extra.expenses.unshift(it.data);
          saveExtra(); render("trash"); notify("Restored");
        })
      );
      form.querySelectorAll("[data-purge]").forEach((b) =>
        b.addEventListener("click", () => {
          extra.trash.splice(Number(b.dataset.purge), 1);
          saveExtra(); render("trash"); notify("Deleted permanently");
        })
      );
      document.getElementById("emptyTrashBtn")?.addEventListener("click", () => {
        if (!confirm("Permanently empty Trash?")) return;
        extra.trash = [];
        saveExtra(); render("trash"); notify("Trash emptied");
      });

      /* Private Sample Reels Library handlers */
      form.querySelectorAll("[data-sr-cat]").forEach((b) =>
        b.addEventListener("click", () => { window._avidiusSampleCat = b.dataset.srCat; render("samples"); })
      );
      document.getElementById("srAddBtn")?.addEventListener("click", () => {
        const title = document.getElementById("srTitle").value.trim();
        const url = document.getElementById("srUrl").value.trim();
        const cat = document.getElementById("srCat").value;
        const note = document.getElementById("srNote").value.trim();
        if (!title || !url) { notify("Enter both title and unlisted link"); return; }
        if (!Array.isArray(extra.sampleReels)) extra.sampleReels = [];
        extra.sampleReels.unshift({ id: "sr_" + Date.now(), title, cat, url, note });
        saveExtra();
        render("samples");
        notify("Sample reel saved to your private library");
      });
      document.getElementById("srCloseVid")?.addEventListener("click", () => {
        window._avidiusSamplePlayId = "";
        render("samples");
      });
      form.querySelectorAll("[data-sr-play]").forEach((b) =>
        b.addEventListener("click", () => {
          const r = (extra.sampleReels || []).find((x) => x.id === b.dataset.srPlay);
          if (!r) return;
          if (getYtId(r.url)) {
            window._avidiusSamplePlayId = r.id;
            render("samples");
          } else {
            window.open(r.url, "_blank", "noopener");
          }
        })
      );
      form.querySelectorAll("[data-sr-copy]").forEach((b) =>
        b.addEventListener("click", () => {
          const r = (extra.sampleReels || []).find((x) => x.id === b.dataset.srCopy);
          if (!r) return;
          navigator.clipboard?.writeText(r.url).then(() => notify("Sample link copied"));
        })
      );
      form.querySelectorAll("[data-sr-wa]").forEach((b) =>
        b.addEventListener("click", () => {
          const r = (extra.sampleReels || []).find((x) => x.id === b.dataset.srWa);
          if (!r) return;
          const lines = [
            `Hi, here is a private sample reel from AVIDIUS (${r.cat}):`,
            `• ${r.title}: ${r.url}`,
            r.note ? `• Note: ${r.note}` : "",
            `Please keep this confidential under studio NDA.`,
          ].filter(Boolean);
          window.open(`https://wa.me/?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
        })
      );
      form.querySelectorAll("[data-sr-del]").forEach((b) =>
        b.addEventListener("click", () => {
          extra.sampleReels = (extra.sampleReels || []).filter((x) => x.id !== b.dataset.srDel);
          if (window._avidiusSamplePlayId === b.dataset.srDel) window._avidiusSamplePlayId = "";
          saveExtra();
          render("samples");
          notify("Sample removed");
        })
      );

      /* Settings save & JSON backup/restore */
      document.getElementById("saveSettingsBtn")?.addEventListener("click", () => {
        extra.settings.companyName = document.getElementById("setCompany").value.trim();
        extra.settings.ownerName = document.getElementById("setOwner").value.trim();
        extra.settings.city = document.getElementById("setCity").value.trim();
        extra.settings.phone = document.getElementById("setPhone").value.trim();
        extra.settings.upiId = document.getElementById("setUpi").value.trim();
        extra.settings.targetRevenue = Number(document.getElementById("setTarget").value || 500000);
        saveExtra();
        notify("Settings saved");
      });
      document.getElementById("saveShowcaseBtn")?.addEventListener("click", () => {
        const cfg = {
          mode: document.getElementById("scMode").value,
          email: document.getElementById("scEmail").value.trim(),
          waNumber: document.getElementById("scWa").value.replace(/\D/g, ""),
          phoneDisplay: document.getElementById("scPhoneDisp").value.trim(),
          heroSub: document.getElementById("scHeroSub").value.trim(),
          maL1: document.getElementById("scMaL1").value.trim(),
          maL2: document.getElementById("scMaL2").value.trim(),
          maL3: document.getElementById("scMaL3").value.trim(),
          maBody: document.getElementById("scMaBody").value.trim(),
          triadL: document.getElementById("scTriadL").value.trim(),
          triadM: document.getElementById("scTriadM").value.trim(),
          triadR: document.getElementById("scTriadR").value.trim(),
          pkg1: document.getElementById("scPkg1").value.trim(),
          pkg2: document.getElementById("scPkg2").value.trim(),
          pkg3: document.getElementById("scPkg3").value.trim(),
          q1: document.getElementById("scQ1").value.trim(),
          q2: document.getElementById("scQ2").value.trim(),
          q3: document.getElementById("scQ3").value.trim(),
        };
        localStorage.setItem("avidius_showcase_cfg_v1", JSON.stringify(cfg));
        localStorage.setItem("avidius_showcase_mode", cfg.mode);
        if (window.avidiusSaveShowcaseConfig) {
          notify("Publishing Showcase to Cloud...");
          window.avidiusSaveShowcaseConfig(cfg).then((ok) => {
            notify(ok ? "Published live to all visitors ✓" : "Saved locally — Sign In to publish globally");
          }).catch(() => {
            notify("Saved locally — deploy Firestore rules / check sign-in to sync");
          });
        } else {
          notify("Showcase settings saved — open showcase.html to view");
        }
      });
      document.getElementById("resetShowcaseBtn")?.addEventListener("click", () => {
        localStorage.removeItem("avidius_showcase_cfg_v1");
        render("settings");
        notify("Showcase reset to defaults");
      });
      document.getElementById("backupNowBtn")?.addEventListener("click", () => {
        const blob = new Blob([JSON.stringify(extra, null, 2)], { type: "application/json" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `avidius-studio-backup-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        notify("Backup downloaded");
      });
      document.getElementById("restoreJsonInp")?.addEventListener("change", (ev) => {
        const f = ev.target.files?.[0];
        if (!f) return;
        const r = new FileReader();
        r.onload = () => {
          try {
            const parsed = JSON.parse(String(r.result || "{}"));
            Object.assign(extra, parsed);
            saveExtra(); render("settings"); notify("Backup restored");
          } catch (_) {
            notify("Invalid JSON file");
          }
        };
        r.readAsText(f);
      });
    }

    render(activeSection);
  }

  /* Expose + bind top-right Notification bell to open Studio Workspace (Revisions) */
  window.openAvidiusSuite = openSuiteModal;
  /* Slide the top cream #navSlider pill smoothly behind Revisions / Reports too */
  function slideTopPill(targetBtn) {
    const slider = document.getElementById("navSlider");
    if (!slider || !targetBtn) return;
    document.querySelectorAll(".nav-btn").forEach((b) => {
      const on = b === targetBtn;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    const parentRect = targetBtn.parentElement.getBoundingClientRect();
    const rect = targetBtn.getBoundingClientRect();
    slider.style.width = `${rect.width}px`;
    slider.style.transform = `translateX(${rect.left - parentRect.left - 4}px)`;
  }

  /* Top bar buttons (open clean focused solo view + smooth sliding pill animation!) */
  const topRevBtn = document.getElementById("topRevisionsBtn");
  const topRepBtn = document.getElementById("topReportsBtn");
  topRevBtn?.addEventListener("click", () => { slideTopPill(topRevBtn); openSuiteModal("revisions", true); });
  topRepBtn?.addEventListener("click", () => { slideTopPill(topRepBtn); openSuiteModal("reports", true); });
  document.getElementById("notifBtn")?.addEventListener("click", (e) => {
    e.stopImmediatePropagation();
    slideTopPill(topRevBtn);
    openSuiteModal("revisions", true);
  });

  /* Left dock buttons (open clean focused solo view — Music shows ONLY Music Library!) */
  document.getElementById("dockInquiries")?.addEventListener("click", (e) => {
    e.stopImmediatePropagation();
    openSuiteModal("inquiries", true);
  });
  document.getElementById("dockStudios")?.addEventListener("click", () => openSuiteModal("studios", true));
  document.getElementById("dockExpenses")?.addEventListener("click", () => openSuiteModal("expenses", true));
  document.getElementById("dockMusic")?.addEventListener("click", (e) => {
    e.stopImmediatePropagation();
    openSuiteModal("soundtrack", true);
  });
  document.getElementById("dockSettings")?.addEventListener("click", () => openSuiteModal("settings", false));

  /* ================= A4 PDF INVOICE GENERATOR + LIVE UPI QR ================= */
  window.openAvidiusInvoicePDF = function (inv) {
    const s = extra.settings || {};
    const upiId = s.upiId || "avidius@upi";
    const company = s.companyName || "AVIDIUS — Wedding Video Editing";
    const owner = s.ownerName || "Satish Tiwari";
    const city = s.city || "Raipur, CG";
    const phone = s.phone || "+91-7772999955";
    const amt = Number(inv.amount || 0);
    const upiUri = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(company)}&am=${amt}&cu=INR&tn=${encodeURIComponent(inv.client + " - " + inv.desc)}`;
    const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(upiUri)}`;
    const invNo = `AV-${String(inv.id || Date.now()).replace(/\D/g, "").slice(-4) || "0101"}`;
    const today = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

    const html = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>Invoice ${invNo} — ${safe(inv.client)}</title>
      <style>
        *{box-sizing:border-box} body{margin:0;padding:40px;font-family:system-ui,-apple-system,Segoe UI,sans-serif;background:#f7f5f0;color:#141518}
        .sheet{max-width:760px;margin:0 auto;background:#fff;padding:44px;border:1px solid rgba(20,21,23,.1);border-radius:12px}
        .top{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #141518;padding-bottom:20px;margin-bottom:28px}
        .brand{font-family:Georgia,serif;font-size:28px;letter-spacing:.12em;margin:0}
        .meta{font-size:12px;color:#555;margin-top:6px;line-height:1.5}
        .inv-tag{text-align:right}
        .inv-tag h2{margin:0;font-size:22px;letter-spacing:.08em}
        .grid{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:28px;font-size:13px}
        table{width:100%;border-collapse:collapse;margin-bottom:28px}
        th{text-align:left;font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:#666;padding:10px;border-bottom:1px solid #ddd}
        td{padding:14px 10px;border-bottom:1px solid #eee;font-size:14px}
        .num{text-align:right;font-variant-numeric:tabular-nums}
        .total{font-size:20px;font-weight:600;background:#f7f5f0}
        .pay{display:flex;align-items:center;justify-content:space-between;gap:24px;padding:20px;border-radius:12px;background:#f7f5f0;border:1px solid #e4cfa0}
        .qr{width:132px;height:132px;border-radius:8px;background:#fff;padding:6px;border:1px solid #ddd}
        .status{display:inline-block;padding:4px 12px;border-radius:999px;font-size:11px;font-weight:600;background:${inv.status === "paid" ? "#d7f2e3" : "#f7ebd1"};color:${inv.status === "paid" ? "#11693a" : "#755517"}}
        .print-btn{display:block;margin:24px auto 0;padding:10px 24px;border:0;border-radius:999px;background:#141518;color:#f7f5f0;font-size:13px;font-weight:600;cursor:pointer}
        @media print{body{background:#fff;padding:0}.sheet{border:0;padding:20px}.print-btn{display:none}}
      </style></head><body>
      <div class="sheet">
        <div class="top">
          <div><img src="assets/logo-dark.png" alt="AVIDIUS" style="height:66px;width:auto;display:block;margin-bottom:8px"><div class="meta">${safe(company)}<br>${safe(owner)} · ${safe(city)}<br>${safe(phone)}</div></div>
          <div class="inv-tag"><h2>INVOICE</h2><div class="meta">No: <strong>${invNo}</strong><br>Date: ${today}<br><span class="status">${inv.status === "paid" ? "PAID" : inv.status === "payout" ? "EDITOR PAYOUT" : "PAYMENT DUE"}</span></div></div>
        </div>
        <div class="grid">
          <div><div style="font-size:11px;color:#777;margin-bottom:4px">BILLED TO</div><strong>${safe(inv.client)}</strong></div>
          <div style="text-align:right"><div style="font-size:11px;color:#777;margin-bottom:4px">UPI PAYMENT ID</div><strong>${safe(upiId)}</strong></div>
        </div>
        <table><thead><tr><th>Description</th><th class="num">Amount (INR)</th></tr></thead><tbody>
          <tr><td>${safe(inv.desc)}</td><td class="num">${inr(amt)}</td></tr>
          <tr class="total"><td>Total</td><td class="num">${inr(amt)}</td></tr>
        </tbody></table>
        <div class="pay">
          <div><strong style="font-size:15px">Scan &amp; Pay via any UPI App</strong><p class="meta" style="margin:6px 0 0">Google Pay · PhonePe · Paytm · BHIM<br>UPI ID: <strong>${safe(upiId)}</strong></p></div>
          <img class="qr" src="${qrSrc}" alt="UPI Payment QR" />
        </div>
        <button class="print-btn" onclick="window.print()">Download / Print A4 PDF</button>
      </div></body></html>`;

    const win = window.open("", "_blank");
    if (!win) {
      notify("Allow popups to open A4 PDF invoice");
      return;
    }
    win.document.open();
    win.document.write(html);
    win.document.close();
  };

  /* ================= GLOBAL COMMAND PALETTE SHORTCUT (Ctrl + K) ================= */
  window.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      document.getElementById("dockSearch")?.click();
    }
  });
})();
