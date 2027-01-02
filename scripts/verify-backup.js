#!/usr/bin/env node
/* =========================================================
   AVIDIUS — Zero-Dependency Backup Integrity Verifier
   Usage: node scripts/verify-backup.js path/to/backup.json
   Generates a SHA-256 manifest without uploading anything.
   ========================================================= */
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const file = process.argv[2];
if (!file) {
  console.error("Usage: node scripts/verify-backup.js <path-to-backup.json>");
  process.exit(1);
}

const full = path.resolve(file);
if (!fs.existsSync(full)) {
  console.error("File not found:", full);
  process.exit(1);
}

const raw = fs.readFileSync(full);
let parsed;
try {
  parsed = JSON.parse(raw.toString("utf8"));
} catch (err) {
  console.error("INVALID JSON:", err.message);
  process.exit(1);
}

const sha256 = crypto.createHash("sha256").update(raw).digest("hex");
const summary = {
  file: path.basename(full),
  bytes: raw.length,
  sha256,
  verifiedAt: new Date().toISOString(),
  topLevelKeys: Object.keys(parsed || {}),
};

const manifestPath = `${full}.sha256.json`;
fs.writeFileSync(manifestPath, JSON.stringify(summary, null, 2) + "\n", "utf8");
console.log("BACKUP VERIFIED ✓");
console.log(JSON.stringify(summary, null, 2));
console.log("Manifest saved:", manifestPath);
