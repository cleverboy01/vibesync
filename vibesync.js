#!/usr/bin/env node

/**
 * VibeDX Sync - Real-time AI Context & Spec Syncer for Vibe Coders
 * Author: Antigravity (Google DeepMind Team)
 * License: MIT
 */

const fs = require('fs');
const path = require('path');

// Terminal color helpers
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  dim: '\x1b[2m',
  green: '\x1b[32m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
  yellow: '\x1b[33m',
  magenta: '\x1b[35m',
  red: '\x1b[31m',
};

console.log(`${colors.cyan}${colors.bright}===========================================`);
console.log(` 🔮 VibeSync v1.0.0 - AI Context Watcher`);
console.log(`===========================================${colors.reset}\n`);

// Determine the target directory to watch and scan
let CWD = process.cwd();

// If running inside the vibe-ddx-sync subdirectory itself, automatically fall back to the parent directory
// so that it scans the actual project instead of its own files!
const isSelfDir = fs.existsSync(path.join(CWD, 'vibesync.js')) && 
                  (path.basename(CWD) === 'vibesync' || path.basename(CWD) === 'vibe-sync' || path.basename(CWD) === 'vibe-ddx-sync');

if (isSelfDir && fs.existsSync(path.join(CWD, '..'))) {
  const parentFiles = fs.readdirSync(path.join(CWD, '..'));
  if (parentFiles.length > 1) {
    CWD = path.resolve(CWD, '..');
  }
}

// Allow passing a custom target directory as a command line argument
if (process.argv[2]) {
  const customPath = path.resolve(process.argv[2]);
  if (fs.existsSync(customPath) && fs.statSync(customPath).isDirectory()) {
    CWD = customPath;
  }
}

// Centrally save all project blueprints and contexts under vibesync/docs/<projectName>
const projectName = path.basename(CWD);
const DOCS_DIR = path.join(__dirname, 'docs', projectName);

// Ensure the central project docs directory exists
if (!fs.existsSync(DOCS_DIR)) {
  fs.mkdirSync(DOCS_DIR, { recursive: true });
}

const SPEC_FILE = 'vibe-spec.md';
const CONTEXT_FILE = 'ai-context.md';
const specFilePath = path.join(DOCS_DIR, SPEC_FILE);
const contextFilePath = path.join(DOCS_DIR, CONTEXT_FILE);

const IGNORE_DIRS = ['.git', 'node_modules', 'dist', 'build', '.idea', '.vscode', 'venv', '.venv', '__pycache__'];
const IGNORE_FILES = [CONTEXT_FILE, 'package-lock.json', '.DS_Store'];

// Ensure basic vibe-spec.md exists in the central docs folder for this project
if (!fs.existsSync(specFilePath)) {
  const defaultSpec = `# 🔮 VibeDX Project Blueprint: ${projectName}

> **نکته برای هوش مصنوعی (AI System Prompt Addon):**
> این داکیومنت به عنوان سند مرجع و مشخصات فنی پروژه (Single Source of Truth) عمل می‌کند. هر زمان که توسعه‌دهنده از شما خواست تغییری اعمال کند، ابتدا این سند را مبنا قرار داده و در صورت لزوم آن را به‌روزرسانی کنید.

## 🎯 هدف اصلی پروژه (Core Purpose)
توضیح کوتاهی در مورد پروژه خود بنویسید. این پروژه چیست و چه مشکلی را حل می‌کند؟

## 🏗️ معماری سیستم (System Architecture)
- **فرانت‌اند:** (مثلاً HTML + CSS + JS)
- **بک‌اند:** (مثلاً Node.js / Express)
- **دیتابیس:** (مثلاً SQLite / MongoDB)

## 🛠️ قوانین توسعه (Development Rules & Guidelines)
1. ساختار کد تمیز و خوانا باشد.
2. تمام قابلیت‌های جدید باید با نوشتن کدهای تمیز و مستندات مناسب همراه باشند.
3. از ابزار \`vibe-sync\` برای همگام‌سازی لحظه‌ای استفاده کنید.

---
*ساخته شده با عشق برای برنامه‌نویسان و Vibe Coderها 🚀*
`;
  fs.writeFileSync(specFilePath, defaultSpec, 'utf8');
  console.log(`${colors.yellow}⚠️ فایل مشخصات فنی پروژه (${SPEC_FILE}) یافت نشد. یک قالب استاندارد و شیک در پوشه داک ایجاد شد: [${path.relative(process.cwd(), specFilePath)}]${colors.reset}`);
}

// Keep track of recently changed files
const recentChanges = new Map();

// Helper to generate ASCII Folder Tree recursively
function generateFolderTree(dir, prefix = '') {
  let result = '';
  let items = [];
  try {
    items = fs.readdirSync(dir);
  } catch (err) {
    return result;
  }

  const filteredItems = items.filter(item => {
    const fullPath = path.join(dir, item);
    const isDir = fs.statSync(fullPath).isDirectory();
    if (isDir && IGNORE_DIRS.includes(item)) return false;
    if (!isDir && (IGNORE_FILES.includes(item) || item === SPEC_FILE || item === 'vibesync.js')) return false;
    return true;
  });

  filteredItems.forEach((item, index) => {
    const fullPath = path.join(dir, item);
    const isDir = fs.statSync(fullPath).isDirectory();
    const isLast = index === filteredItems.length - 1;
    const connector = isLast ? '└── ' : '├── ';

    result += `${prefix}${connector}${item}${isDir ? '/' : ''}\n`;

    if (isDir) {
      const nextPrefix = prefix + (isLast ? '    ' : '│   ');
      result += generateFolderTree(fullPath, nextPrefix);
    }
  });

  return result;
}

// Helper to scan a directory recursively for files to parse annotations
function getFilesToParse(dir, fileList = []) {
  let items = [];
  try {
    items = fs.readdirSync(dir);
  } catch (err) {
    return fileList;
  }

  items.forEach(item => {
    const fullPath = path.join(dir, item);
    let stats;
    try {
      stats = fs.statSync(fullPath);
    } catch (e) {
      return;
    }

    if (stats.isDirectory()) {
      if (!IGNORE_DIRS.includes(item)) {
        getFilesToParse(fullPath, fileList);
      }
    } else {
      if (!IGNORE_FILES.includes(item) && item !== 'vibesync.js') {
        fileList.push(fullPath);
      }
    }
  });

  return fileList;
}

// Helper to parse a single file for @vibe comments
function parseVibeComments(filePath) {
  const ext = path.extname(filePath);
  const allowedExtensions = ['.js', '.ts', '.py', '.go', '.java', '.c', '.cpp', '.cs', '.html', '.css', '.vue', '.jsx', '.tsx', '.rs', '.rb', '.php', '.sh'];
  if (!allowedExtensions.includes(ext)) return null;

  let content = '';
  try {
    content = fs.readFileSync(filePath, 'utf8');
  } catch (err) {
    return null;
  }

  const lines = content.split(/\r?\n/);
  const annotations = {
    apis: [],
    todos: [],
    features: [],
    notes: []
  };

  lines.forEach((line, index) => {
    // Regex for annotations: @vibe-api, @vibe-todo, @vibe-feature, @vibe-note
    const apiMatch = line.match(/@vibe-api\s+(GET|POST|PUT|DELETE|PATCH)\s+(\S+)\s*-\s*(.*)/i);
    const todoMatch = line.match(/@vibe-todo\s+(.*)/i);
    const featureMatch = line.match(/@vibe-feature\s+(\S.*?)\s*-\s*(.*)/i);
    const noteMatch = line.match(/@vibe-note\s+(.*)/i);

    const relativePath = path.relative(CWD, filePath);

    if (apiMatch) {
      annotations.apis.push({
        method: apiMatch[1].toUpperCase(),
        route: apiMatch[2],
        description: apiMatch[3].trim(),
        file: relativePath,
        line: index + 1
      });
    } else if (todoMatch) {
      annotations.todos.push({
        text: todoMatch[1].trim(),
        file: relativePath,
        line: index + 1
      });
    } else if (featureMatch) {
      annotations.features.push({
        name: featureMatch[1].trim(),
        description: featureMatch[2].trim(),
        file: relativePath,
        line: index + 1
      });
    } else if (noteMatch) {
      annotations.notes.push({
        text: noteMatch[1].trim(),
        file: relativePath,
        line: index + 1
      });
    }
  });

  // Check if we found anything
  if (annotations.apis.length || annotations.todos.length || annotations.features.length || annotations.notes.length) {
    return annotations;
  }
  return null;
}

// Core Sync Function
function syncAIContext() {
  console.log(`${colors.dim}[VibeDX] در حال همگام‌سازی و تحلیل کدها...${colors.reset}`);

  // 1. Load Custom Spec
  let customSpec = '';
  try {
    customSpec = fs.readFileSync(specFilePath, 'utf8');
  } catch (err) {
    customSpec = '# 🔮 VibeDX Project Blueprint\n(سند مشخصات بارگذاری نشد)';
  }

  // 2. Generate File Tree
  const fileTree = generateFolderTree(CWD);

  // 3. Scan & Parse Comments
  const allFiles = getFilesToParse(CWD);
  const parsedData = {
    apis: [],
    todos: [],
    features: [],
    notes: []
  };

  allFiles.forEach(file => {
    const res = parseVibeComments(file);
    if (res) {
      parsedData.apis.push(...res.apis);
      parsedData.todos.push(...res.todos);
      parsedData.features.push(...res.features);
      parsedData.notes.push(...res.notes);
    }
  });

  // 4. Construct AI Context Output
  let aiContext = `<!--
⚠️ هشدار برای هوش مصنوعی (System Instruction Addon)
این یک فایل تولید شده خودکار توسط ابزار VibeDX Sync است. این فایل ساختار زنده و حال حاضر کل دایرکتوری پروژه را به همراه مشخصات فنی در بر دارد.
هر زمان که کاربر تغییری ایجاد کرد یا درخواستی داد، از اطلاعات این فایل به عنوان آخرین وضعیت پروژه استفاده کنید.
-->

# 🔮 نقشه راه زنده پروژه (Live AI Context & Codebase Blueprint)

> **آخرین به‌روزرسانی:** ${new Date().toLocaleString('fa-IR')} 🕒
> **وضعیت همگام‌سازی:** فعال و زنده (Real-time Watch Active) 🟢

---

## 🏗️ ساختار فایل‌های پروژه (Directory Tree)
\`\`\`text
.
${fileTree || '├── (خالی)\n'}
\`\`\`

---

## 📝 مشخصات فنی و اهداف پروژه (Project Specification)
این بخش به صورت زنده از فایل \`${SPEC_FILE}\` همگام‌سازی می‌شود:

${customSpec}

---

## ⚡ قابلیت‌های خودکار شناسایی شده از کد (Auto-Discovered Features)
لیست قابلیت‌هایی که با تگ \`@vibe-feature\` در کامنت‌های کدهای شما ثبت شده‌اند:

${parsedData.features.length === 0 ? '*هیچ قابلیتی با تگ `@vibe-feature` یافت نشد.*' : ''}
${parsedData.features.map(f => `- **${f.name}**: ${f.description} _[در فایل [${f.file}](file:///${path.join(CWD, f.file).replace(/\\/g, '/')}#L${f.line})]__`).join('\n')}

---

## 🌐 مسیرهای ارتباطی و APIها (Detected APIs & Routes)
لیست APIهای تعریف شده در پروژه با تگ \`@vibe-api\`:

${parsedData.apis.length === 0 ? '*هیچ API مشخصی با تگ `@vibe-api` یافت نشد.*' : ''}
${parsedData.apis.map(api => `- \`${api.method}\` **${api.route}** : ${api.description} _[در فایل [${api.file}](file:///${path.join(CWD, api.file).replace(/\\/g, '/')}#L${api.line})]__`).join('\n')}

---

## 📝 لیست کارهای در دست اقدام (Active TODO List)
کارهایی که باید انجام شوند، استخراج شده از کامنت‌ها با تگ \`@vibe-todo\`:

${parsedData.todos.length === 0 ? '*🟢 تبریک! هیچ کاری در لیست کارهای در دست اقدام باقی نمانده است.*' : ''}
${parsedData.todos.map(todo => `- [ ] ${todo.text} _[در فایل [${todo.file}](file:///${path.join(CWD, todo.file).replace(/\\/g, '/')}#L${todo.line})]__`).join('\n')}

---

## 💡 یادداشت‌های پروژه (Developer Notes)
یادداشت‌های استخراج شده با تگ \`@vibe-note\`:

${parsedData.notes.length === 0 ? '*هیچ یادداشتی ثبت نشده است.*' : ''}
${parsedData.notes.map(n => `- 💡 ${n.text} _[در فایل [${n.file}](file:///${path.join(CWD, n.file).replace(/\\/g, '/')}#L${n.line})]__`).join('\n')}

---

## 🕒 تغییرات اخیر پروژه (Recent File Activity)
تغییراتی که اخیراً در دایرکتوری رخ داده است:

${recentChanges.size === 0 ? '*در انتظار اولین تغییرات...*' : ''}
${Array.from(recentChanges.entries()).map(([file, time]) => `- 📝 فایل \`${file}\` در ساعت \`${time}\` تغییر کرد.`).join('\n')}
`;

  try {
    fs.writeFileSync(contextFilePath, aiContext, 'utf8');
    console.log(`${colors.green}${colors.bright}🟢 [VibeSync] فایل داکیومنت پروژه [${projectName}] با موفقیت در پوشه داک به‌روزرسانی شد! (${allFiles.length} فایل بررسی شدند)${colors.reset}`);
    console.log(`${colors.dim}📂 مسیر فایل داک: ${contextFilePath}${colors.reset}\n`);
  } catch (err) {
    console.error(`${colors.red}❌ خطا در نوشتن فایل داکیومنت: ${err.message}${colors.reset}`);
  }
}

// Debounce helper to prevent excessive syncing on fast edits
let debounceTimeout = null;
function triggerSync(changedFile = '') {
  if (changedFile) {
    const relative = path.relative(CWD, changedFile);
    if (!IGNORE_DIRS.some(d => relative.startsWith(d)) && !IGNORE_FILES.includes(relative) && relative !== 'vibesync.js') {
      recentChanges.set(relative, new Date().toLocaleTimeString('fa-IR'));
      // Keep only last 5 changes to prevent bloat
      if (recentChanges.size > 5) {
        const firstKey = recentChanges.keys().next().value;
        recentChanges.delete(firstKey);
      }
    }
  }

  if (debounceTimeout) {
    clearTimeout(debounceTimeout);
  }

  debounceTimeout = setTimeout(() => {
    syncAIContext();
  }, 250);
}

// Run initial sync on startup
triggerSync();

// Watch current directory recursively
console.log(`${colors.blue}👀 در حال نظارت زنده بر روی تغییرات پروژه... (برای خروج Ctrl+C بزنید)${colors.reset}\n`);

let watcher;
try {
  watcher = fs.watch(CWD, { recursive: true }, (eventType, filename) => {
    if (!filename) return;

    const fullPath = path.join(CWD, filename);
    
    // Ignore patterns
    if (IGNORE_DIRS.some(dir => filename.split(path.sep).includes(dir))) return;
    if (IGNORE_FILES.includes(filename) || filename === 'vibesync.js') return;

    triggerSync(fullPath);
  });
} catch (err) {
  console.error(`${colors.red}❌ خطایی در راه‌اندازی واچر رخ داد: ${err.message}`);
  console.log(`سیستم شما از واچر بازگشتی (recursive watch) پشتیبانی کامل نمی‌کند. در حال سوییچ به حالت پسیو...${colors.reset}`);
}

// Handle exit cleanly
process.on('SIGINT', () => {
  if (watcher) watcher.close();
  console.log(`\n${colors.yellow}👋 خروج از VibeSync. همگام‌سازی متوقف شد.${colors.reset}`);
  process.exit();
});
