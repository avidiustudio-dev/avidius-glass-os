# AVIDIUS — Private Google Drive Structure & Security Checklist

> **Zero-cost Spark storage strategy:** Store all raw wedding footage, previews, final 4K masters, and encrypted/manual Firestore backups inside your dedicated AVIDIUS Google account Drive — **never** in Firebase Hosting, Firestore, or the public GitHub repository.

## Folder Hierarchy

```text
AVIDIUS PRIVATE DRIVE/
├── 01_CLIENT_PROJECTS/
│   └── CLIENT_001/
│       └── PROJECT_NAME/
│           ├── 01_RAW_ASSETS/
│           ├── 02_PREVIEW/
│           ├── 03_REVISIONS/
│           ├── 04_FINAL_DELIVERY/
│           └── 05_DOCUMENTS/
├── 02_PREVIEW_FILMS/
├── 03_FINAL_DELIVERY/
├── 04_DATABASE_BACKUPS/
│   ├── Daily/
│   └── Manual/
├── 05_SYSTEM_BACKUPS/
└── 06_DOCUMENTS/
```

## Security Rules
1. Keep every client folder **Restricted** by default (never set "Anyone with link can edit").
2. Share only the specific `02_PREVIEW/` or `04_FINAL_DELIVERY/` link with that client's email (Viewer only).
3. Save only the Drive **URL / Folder ID** inside Firestore (`projects/{projectId}.previewUrl` / `finalUrl`).
4. **Never** put Google OAuth client secrets or refresh tokens inside browser JavaScript (`index.html`, `app.js`, `modules.js`, `showcase.html`) or commit them to GitHub.
5. For manual backups: export JSON from **Glass OS → Settings → Download JSON**, run `node scripts/verify-backup.js <backup.json>`, then upload both the JSON and SHA-256 manifest to `04_DATABASE_BACKUPS/Manual/`.
