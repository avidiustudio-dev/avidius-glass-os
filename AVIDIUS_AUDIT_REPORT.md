# AVIDIUS — Phase 01 Read-Only Architecture & Security Audit Report

> **Date:** 2027-01-02  
> **Project:** AVIDIUS — Timeless Wedding Cinema & Glass OS  
> **Live URL:** https://avidius-glass-os.web.app/showcase.html  
> **Firebase Project ID:** `avidius-glass-os` (Firestore: `(default)`, region `asia-south1` Mumbai)  
> **Hosting Plan:** Firebase Spark (Free Plan, ₹0/month target)  
> **Mode:** **STRICTLY READ-ONLY** — no production files modified, renamed, or deployed.

---

## 1. Architecture & Directory Map

Zero-build static Vanilla HTML/CSS/ES2022 web platform deployed directly to Firebase Hosting via GitHub Actions.

```text
avidius-glass-os/
├── .github/workflows/
│   └── firebase-hosting-merge.yml   # Auto-deploy to Firebase Hosting on push to main
├── assets/
│   ├── hero-palace.jpg              # 747.0 KB (1344x756, NDA-safe AI editorial)
│   ├── teaser-courtyard.jpg         # 699.8 KB (1344x756, NDA-safe AI editorial)
│   ├── sangeet-lights.jpg           # 674.7 KB (1344x756, NDA-safe AI editorial)
│   ├── logo-dark.png                # 7.8 KB (transparent vertical logo)
│   ├── logo-white.png               # 7.6 KB (transparent vertical logo)
│   ├── logo-dark-mark.png           # 6.0 KB (compact horizontal wordmark)
│   └── logo-white-mark.png          # 5.8 KB (compact horizontal wordmark)
├── index.html                       # 15.2 KB — Glass OS Admin/Owner shell
├── styles.css                       # 78.9 KB — Glass OS 6-theme UI system
├── app.js                           # 97.1 KB — Glass OS core views, slideshow, projects, accounts
├── modules.js                       # 75.6 KB — Music (2,630 tracks), Sample Reels, Settings, CMS, PDF Invoice
├── firebase-sync.js                 # 3.9 KB — Firebase Auth + Firestore SDK v11.6.1
├── music-catalog.json               # 372.1 KB — Lazy-loaded static track catalog
├── showcase.html                    # 81.9 KB — Public Takumi-style marketing showcase
├── manifest.webmanifest             # 0.4 KB — PWA manifest
├── sw.js                            # 1.0 KB — Minimal network-first Service Worker
├── app-icon.svg                     # 0.6 KB — SVG icon
├── firestore.rules                  # 0.6 KB — Firestore Security Rules
├── firebase.json                    # 1.1 KB — Hosting headers, rewrites & rules pointer
├── .firebaserc                      # Default project alias: avidius-glass-os
└── .gitignore                       # Blocks local .bat, logs, node_modules, .firebase, secret keys
```

**Total Deployable Payload:** ~2.8 MB (no build step, no `package.json`, no `node_modules`).

---

## 2. Existing Features & Routes

| Route / Entry | Status | Details |
|---|---|---|
| `/showcase.html` | **COMPLETED** | Awwwards bottom-anchored Hero, 4 themes (`Light`, `Sumi`, `Botanical`, `Espresso`) with theme-matched photo grades & radial iris wipe, animated gold-foil Philosophy, sticky Case Studies reel, Studio Trust + NDA metrics + anonymous quotes, 4-step White-Label Workflow, Dark Interlude, 3 rate-free Packages (`Full Wedding Film`, `Short Film`, `Sangeet Edit`), Before/After Film Grade slider, Direct Studio Concierge (`WhatsApp`, `Phone`, `Email`), Lenis smooth scroll, OG share tags, Firestore CMS hydration (60-min TTL). |
| `/` (`index.html`) | **COMPLETED** | Glass OS Owner Workspace: default Slideshow, Home Bento overview, Projects (4 views), Editors portal, Accounts (with PDF Invoice + UPI QR + WA reminder), Revisions, Reports, Studios, Inquiries, Expenses, Production Desk, Personal Finance, Trash, Music Library (2,630 tracks + inline YouTube), Private Sample Reels Library, Settings + Showcase Website Editor. |
| `/admin/` | **MISSING** | Currently `/` is the single-owner Glass OS workspace; no separate `/admin/` route exists. |
| `/client/` (Client Portal) | **MISSING** | Not yet built. No client-assigned project read view or client revision submission portal. |
| `robots.txt` / `sitemap.xml` | **MISSING** | Not yet created. |
| Offline fallback page | **PARTIAL** | `sw.js` falls back to cached `/` or `/index.html`, no dedicated `offline.html`. |

---

## 3. Firebase Dependency Map

| Service | Usage | Spark Safe? |
|---|---|---|
| **Firebase Hosting** | Static files (`public: "."`), HTTPS, security headers, 30-day `/assets/**` cache, 7-day `music-catalog.json` cache. | **YES** (10 GB storage / 10 GB mo transfer) |
| **Firebase Auth** | Email/Password + Google Sign-In (`popup` with `redirect` fallback). | **YES** (50k MAU free) |
| **Cloud Firestore** | Only `workspaces/{uid}` (single doc per user) and `public/showcase` (single CMS doc). **Zero `onSnapshot` listeners.** | **YES** (50k reads/day, 20k writes/day, 1 GB) |
| **Cloud Storage** | Not used (only default `storageBucket` string present in config). | **N/A** |
| **Cloud Functions / Scheduler / Blaze** | **None used.** | **Spark-only** |

**External Free APIs:** Google Fonts, Lenis CDN (`jsdelivr`), `youtube-nocookie.com`, `itunes.apple.com/search` (cached in `localStorage`), `api.qrserver.com` (print invoice only), 2 Unsplash URLs in `app.js` slideshow fallback.

---

## 4. Security & Performance Findings

### Security
| Area | Severity | Finding |
|---|---|---|
| Service Account / Secrets | **PASS** | None committed in repo. `.gitignore` blocks `*service-account*.json`, `*firebase-adminsdk*.json`, `.env*`. |
| `workspaces/{userId}` Rules | **PASS** | Strictly scoped to `request.auth != null && request.auth.uid == userId`. |
| `public/showcase` Rules | **MEDIUM (Align with Blueprint)** | Currently checks `request.auth.token.email == "avidiustudio@gmail.com"`. Blueprint requires **trusted role provisioning (`userRoles/{uid}`)** rather than email strings when moving to Phase 02 multi-role (Admin/Editor/Client). |
| Default Deny Rule | **PASS** | `match /{document=**} { allow read, write: if false; }`. |
| HTTP Security Headers | **PASS** | `HSTS`, `nosniff`, `SAMEORIGIN`, `Referrer-Policy`, `Permissions-Policy` enabled. |
| GitHub Actions Pinning | **LOW** | `actions/checkout@v4` and `FirebaseExtended/action-hosting-deploy@v0` use floating tags instead of pinned commit SHAs. No `permissions:` block explicitly declared. |
| Manual Rules Deploy | **MANUAL SETUP REQUIRED** | GitHub Actions deploys Hosting only. Updated `firestore.rules` must be deployed via `firebase deploy --only firestore:rules --project avidius-glass-os`. |

### Performance
- **Images:** Full-quality originals restored (`~2.12 MB` total across 3 JPGs) with `loading="lazy" decoding="async"` and 30-day browser cache. Further optional gain: convert via true lossless/high-quality WebP encoder (`cwebp -q 90`) when available.
- **Leftover Unused CSS:** `showcase.html` still contains ~150 lines of dead `.film-*` and `.inq-*` CSS rules from earlier layouts (safe to prune anytime).
- **Firestore Read Protection:** `showcase.html` uses a 60-minute `localStorage` TTL cache before querying `public/showcase`.

---

## 5. Missing Features vs. Blueprint & Migration Risks

| Blueprint Module | Current State | Migration Risk / Note |
|---|---|---|
| **Role-Based Auth (`userRoles/{uid}`)** | **MISSING** | Needed before enabling Client Portal or Editor accounts. Must never allow client-side self-assignment. |
| **Client Portal (`/client/`)** | **MISSING** | New isolated view + Firestore `projects/{projectId}` collection scoped strictly by assigned `clientUid`. |
| **Public Enquiries Collection** | **MISSING** | Currently `showcase.html` uses zero-storage direct WhatsApp/Phone/Email concierge (no spam risk, ₹0 Firestore writes). |
| **Google Drive API Integration** | **MISSING** | Requires OAuth consent setup & dedicated Drive folder IDs. **Risk:** Never put OAuth client secret or refresh token in browser code! |
| **Daily Automated Backup Workflow** | **MISSING** | Current backup is manual JSON download in `Settings`. Automated GitHub Actions backup requires Workload Identity Federation / read-only identity & **must not** upload backup payloads to the public GitHub repo. |
| **Analytics & SEO (`robots.txt`, `sitemap.xml`, GA4)** | **PARTIAL** | OG tags & meta description are done on `showcase.html`; `robots.txt`, `sitemap.xml`, `canonical`, JSON-LD, and privacy-safe GA4 events are pending. |
| **Service Worker Private Data Exclusion** | **PARTIAL** | `sw.js` currently caches same-origin `GET` responses dynamically — fine for static HTML/JS/CSS, safe from Firestore API (cross-origin), but should explicitly exclude future `/admin/` & `/client/` routes. |

---

## 6. Spark Compatibility Report
- **Current Monthly Cost:** **₹0 / month** on Firebase Spark.
- **No Blaze Dependencies:** Zero Cloud Functions, Cloud Run, Cloud Scheduler, Cloud Storage uploads, or managed Firestore scheduled exports.
- **Hard Guardrail:** Firebase Spark will **not** auto-upgrade to Blaze without manually linking a billing card.

---

## 7. Recommended Sequence (Per Blueprint)
1. **Owner Review:** Confirm this Phase 01 audit report before modifying any schema/rules.
2. **Phase 02 (Core Data Model & Security):** Provision `userRoles/{uid}` + strict rules for `projects`, `clients`, `enquiries`, `settings` + negative auth tests.
3. **Phase 03 (Client Portal):** Build `/client/` read-only milestone/preview/revision view (preserving existing `/` Glass OS and `/showcase.html`).
4. **Phase 04 (Google Drive Links):** Save Drive folder/file IDs cleanly without exposing OAuth secrets in frontend code.
5. **Phase 05 (PWA & Offline States):** Explicit `ONLINE/OFFLINE/SYNCING/SYNC COMPLETE/SYNC FAILED` indicators + private-route SW exclusion + `offline.html`.
6. **Phase 06 (CI & Backup):** Pin GitHub Action SHAs, add least-privilege `permissions:`, add manual/scheduled backup workflow with SHA-256 verification.
7. **Phase 07 (Analytics & SEO):** Add `robots.txt`, `sitemap.xml`, canonical tags, JSON-LD, and PII-free GA4 events.

---

*Report generated in strict read-only mode. Awaiting owner approval to begin Phase 02.*
