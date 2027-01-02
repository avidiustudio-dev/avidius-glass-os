# AVIDIUS — Production Readiness Report (Spark Free Plan)

> **Date:** 2027-01-02  
> **Live Showcase:** https://avidius-glass-os.web.app/showcase.html  
> **Live Glass OS:** https://avidius-glass-os.web.app  
> **Live Client Portal:** https://avidius-glass-os.web.app/client/  
> **Target Monthly Cost:** **₹0 / month** (Firebase Spark Free Plan)

## Module Status Matrix

| Module | Status | Notes |
|---|---|---|
| Public Showcase (`/showcase.html`) | **COMPLETED** | Awwwards hero, 4 themes (`Light`, `Sumi`, `Botanical`, `Espresso`) with photo color grades & radial iris wipe, animated gold-foil Philosophy, Case Studies reel, Studio Trust + NDA metrics, 4-step Workflow, Dark Interlude, 3 rate-free Packages, Film Grade slider, Direct Concierge, Lenis smooth scroll, OG tags, Canonical, JSON-LD. |
| Glass OS Owner Workspace (`/`) | **COMPLETED** | Default Slideshow, Home Bento, Projects, Editors, Accounts + PDF Invoice (UPI QR), Revisions, Reports, Studios, Inquiries, Expenses, Production Desk, Personal Finance, Trash, Music Library (2,630 tracks + inline YouTube), Private Sample Reels Library, Showcase Editor + Firestore sync. |
| Private Client Portal (`/client/`) | **COMPLETED** | Email/Password login, `clientUid`-scoped project queries, 8-step milestone tracker, Drive preview/final links, revision request submission, `ONLINE/OFFLINE/SYNCING` pill, `noindex`. |
| Role-Based Firestore Rules (`firestore.rules`) | **REQUIRES MANUAL SETUP** | Written and committed with `userRoles/{uid}` + owner fallback. **Must run `firebase deploy --only firestore:rules --project avidius-glass-os` once locally.** |
| SEO (`robots.txt`, `sitemap.xml`, OG, JSON-LD) | **COMPLETED** | `/showcase.html` indexed; `/admin/` and `/client/` blocked. |
| PWA & Offline Fallback (`sw.js`, `offline.html`) | **COMPLETED** | Public static caching only; `/admin/` & `/client/` excluded; offline fallback active. |
| Google Drive Folder Blueprint | **REQUIRES MANUAL SETUP** | Documented in `DRIVE_STRUCTURE.md`. Create folders in dedicated AVIDIUS Drive & paste restricted URLs into projects. |
| Backup Verification (`scripts/verify-backup.js`) | **COMPLETED** | Zero-dependency SHA-256 manifest verifier for manual JSON exports. |
| Automated Daily Cloud Backup (GitHub Actions + OIDC) | **BLOCKED / REQUIRES MANUAL SETUP** | Requires Google Cloud Workload Identity Federation + OAuth setup for Drive upload. Do not store OAuth secrets in browser or public repo. |
| CI Security & Syntax Audit (`security-audit.yml`) | **COMPLETED** | Auto-checks no secret keys, no >25 MB videos, and JS syntax on push/PR to `main`. |
| Firebase Spark Cost Guardrail | **COMPLETED** | Zero Cloud Functions, Cloud Run, Cloud Scheduler, Cloud Storage uploads, or managed Blaze backups. |

## Mandatory Owner Checklist (Manual Steps)
1. Deploy updated Firestore rules from Command Prompt:
   ```cmd
   cd C:\Users\satee\.gemini\antigravity\scratch\avidius-glass-os
   firebase deploy --only firestore:rules --project avidius-glass-os
   ```
2. (Optional) Create `userRoles/{YOUR_UID}` with `{ role: "admin" }` in Firebase Console → Firestore.
3. (Optional) Verify Google Sign-In is enabled in Firebase Console → Authentication → Sign-in method.
4. Keep downloaded Firebase service account `.json` key deleted from Downloads/Desktop.
5. Check Firebase Console → Usage monthly (Hosting transfer vs 10 GB/mo, Firestore reads vs 50k/day).
