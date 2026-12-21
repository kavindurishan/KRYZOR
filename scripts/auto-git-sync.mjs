import fs from "node:fs";
import path from "node:path";
import { execFileSync, spawn } from "node:child_process";

const ROOT = process.cwd();
const DEBOUNCE_MS = 3000;
const IGNORED_DIRS = new Set([
  ".git",
  ".next",
  "node_modules",
  ".vercel",
  ".turbo",
  "dist",
  "out",
]);

let debounceTimer = null;
let syncing = false;
let pendingSync = false;

function isIgnored(relPath) {
  if (!relPath) return true;
  const normalized = relPath.replace(/\\/g, "/");
  const parts = normalized.split("/");
  if (parts.some((p) => IGNORED_DIRS.has(p))) return true;
  if (parts[parts.length - 1].startsWith(".env")) return true;
  return false;
}

function runGit(args) {
  return execFileSync("git", args, {
    cwd: ROOT,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  }).trim();
}

function formatList(items) {
  if (items.length <= 3) return items.join(", ");
  return `${items.slice(0, 2).join(", ")} and ${items.length - 2} more`;
}

function buildCommitMessage(statusOutput) {
  const added = [];
  const modified = [];
  const removed = [];

  for (const rawLine of statusOutput.split(/\r?\n/)) {
    if (!rawLine.trim()) continue;
    const code = rawLine.slice(0, 2);
    const filePath = rawLine.slice(3).trim().replace(/^"|"$/g, "");
    const baseName = path.basename(filePath);

    if (code.includes("D")) {
      removed.push(baseName);
    } else if (code.includes("?") || code.includes("A")) {
      added.push(baseName);
    } else {
      modified.push(baseName);
    }
  }

  const parts = [];
  if (added.length > 0) parts.push(`Add ${formatList(added)}`);
  if (modified.length > 0) parts.push(`Update ${formatList(modified)}`);
  if (removed.length > 0) parts.push(`Remove ${formatList(removed)}`);

  return parts.length > 0 ? parts.join("; ") : "Update project files";
}

function syncChanges() {
  if (syncing) {
    pendingSync = true;
    return;
  }

  syncing = true;
  try {
    const status = runGit(["status", "--porcelain"]);
    if (!status) {
      return;
    }

    const message = buildCommitMessage(status);
    const branch = runGit(["branch", "--show-current"]) || "main";

    runGit(["add", "-A"]);
    // Re-check staged changes in case only gitignored files changed
    const staged = runGit(["diff", "--cached", "--name-only"]);
    if (!staged) {
      return;
    }

    runGit(["commit", "-m", message]);
    console.log(`[auto-git] Committed: "${message}"`);

    runGit(["push", "origin", branch]);
    console.log(`[auto-git] Pushed to origin/${branch}`);
  } catch (err) {
    const stderr = err?.stderr ? String(err.stderr).trim() : err?.message || String(err);
    console.error(`[auto-git] Sync error: ${stderr}`);
  } finally {
    syncing = false;
    if (pendingSync) {
      pendingSync = false;
      scheduleSync();
    }
  }
}

function scheduleSync() {
  if (debounceTimer) clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    debounceTimer = null;
    syncChanges();
  }, DEBOUNCE_MS);
}

// Optional: run `next dev` alongside the watcher when passed --with-dev
if (process.argv.includes("--with-dev")) {
  const devProc = spawn("npm", ["run", "dev"], {
    cwd: ROOT,
    stdio: "inherit",
    shell: true,
  });
  devProc.on("exit", (code) => process.exit(code ?? 0));
}

console.log("[auto-git] Watching workspace for add/edit/remove changes...");

// Perform an initial sync if there are already uncommitted changes
scheduleSync();

const watcher = fs.watch(ROOT, { recursive: true }, (_eventType, filename) => {
  if (!filename || isIgnored(filename)) return;
  scheduleSync();
});

process.on("SIGINT", () => {
  watcher.close();
  process.exit(0);
});
