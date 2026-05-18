# 🔮 VibeSync
> **Zero-Dependency, Real-Time AI Developer Experience (DX) & Codebase Blueprint Syncer for Vibe Coders!** 🚀

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D%2016.0.0-green.svg)](https://nodejs.org/)
[![AI-DX](https://img.shields.io/badge/Developer%20Experience-AI%20Friendly-magenta.svg)](#)

---

## 🌐 Language Options / انتخاب زبان
- [English Version](#english-readme)
- [نسخه فارسی (Persian Version)](#راهنمای-فارسی)

---

# English README

## 🧐 What is VibeSync?
In the era of **Vibe Coding** (building applications with the power of LLMs like Gemini, Claude, Cursor, and Copilot), the biggest challenge is **hallucination**. AI easily forgets your directory structure, newly added routes, or active TODOs.

**VibeSync** runs in the background, watches your workspace recursively, and compiles a comprehensive, real-time reference blueprint called `ai-context.md` centrally inside the `docs/` folder of this tool. Your target project folder remains **100% clean and untouched!**

---

## ✨ Features
* 📁 **Zero Project Clutter:** Scans your project but writes all documentation centrally inside `vibesync/docs/<projectName>/`.
* 🌳 **Real-Time Directory Tree:** Recursively draws a clean, ASCII folder structure.
* 🔎 **Annotation Extraction:** Auto-extracts special developer comments starting with `@vibe`.
* ⚡ **Smart Location Resolution:** Run it from inside the tool, run it from your target project, or pass any folder path as an argument!
* 🚀 **Zero Dependencies:** Pure vanilla Node.js, runs in milliseconds with zero package installations.
* 🐍 **Python & Web Friendly:** Automatically ignores heavy folders like `.venv`, `node_modules`, `.git`, and `__pycache__`.

---

## 🏷️ Magic Comment Annotations
Mark your code with these special tags in any programming language (JS, Python, Go, CSS, etc.) and watch them sync live:

1. **APIs (`@vibe-api`):** Document your routes easily.
   ```javascript
   // @vibe-api GET /api/users - Returns list of active users
   ```
2. **Tasks (`@vibe-todo`):** Mark active tasks for your AI to complete.
   ```python
   # @vibe-todo Implement JWT Authentication
   ```
3. **Features (`@vibe-feature`):** Document core modules and designs.
   ```css
   /* @vibe-feature Glassmorphism - Premium translucent UI design */
   ```
4. **Notes (`@vibe-note`):** Write reminders or crucial instructions for the LLM.
   ```go
   // @vibe-note Make sure to run tests in mock mode
   ```

---

## 🛠️ Quick Start

### 1. Run inside your Target Project (Recommended)
Simply open a terminal in your project directory and run the script:
```bash
node /absolute/path/to/vibesync/vibesync.js
```

### 2. Run from the Tool Directory
Open a terminal inside the `vibesync` directory and pass the path of your target project:
```bash
node vibesync.js /path/to/your/project
```

### 3. Output Directory
Your documents will be beautifully saved under:
📂 `vibesync/docs/<your-project-name>/ai-context.md`

> [!IMPORTANT]
> Simply feed this central `ai-context.md` to your AI Chat (or type `@ai-context.md` in Cursor) and ask: *"Complete task #1 in my TODO list."* The AI will act with 100% precision!

---
---

# راهنمای فارسی

## 🧐 ابزار VibeSync چیست؟
در دنیای مدرن توسعه نرم‌افزار با **وایب‌کدینگ** (کدنویسی با کمک هوش مصنوعی مثل Gemini، Claude، Cursor و Copilot)، بزرگترین چالش **توهم هوش مصنوعی (Hallucination)** است. هوش مصنوعی به راحتی ساختار درختی پروژه، روت‌های جدید اضافه شده یا کارهای در دست اقدام (TODO) را فراموش می‌کند.

ابزار **VibeSync** در پس‌زمینه سیستم شما اجرا شده، پروژه هدف را رصد می‌کند و یک سند مرجع جامع به نام `ai-context.md` را به صورت کاملاً تفکیک‌شده در پوشه مرکزی `docs/` این ابزار ذخیره می‌کند. پوشه پروژه شما **۱۰۰٪ تمیز و بدون هیچ فایل اضافه‌ای** باقی می‌ماند!

---

## ✨ قابلیت‌ها
* 📁 **پروژه کاملاً پاکیزه:** کدهای پروژه شما را اسکن می‌کند اما داکیومنت‌ها را به صورت متمرکز در مسیر `vibesync/docs/<projectName>/` ذخیره می‌کند.
* 🌳 **ترسیم درختی ساختار فایل‌ها:** ترسیم ساختار درختی فایل‌ها به صورت ASCII و لحظه‌ای.
* 🔎 **استخراج هوشمند کامنت‌ها:** اسکن و استخراج کامنت‌های توسعه‌دهنده که با تگ `@vibe` علامت‌گذاری شده‌اند.
* ⚡ **تشخیص مسیر فوق‌العاده هوشمند:** می‌توانید آن را از درون پوشه ابزار اجرا کنید، یا از درون پروژه هدف صدا بزنید، یا آدرس هر فولدری در سیستم را به عنوان ورودی به آن بدهید!
* 🚀 **بدون نیاز به نصب پکیج (Zero Dependencies):** با نود جی‌اس خالص نوشته شده و در صدم ثانیه اجرا می‌شود.
* 🐍 **فیلتر هوشمند محیط مجازی:** پوشه‌های سنگین مثل `.venv`، `node_modules`، `.git` و `__pycache__` را به صورت خودکار نادیده می‌گیرد.

---

## 🏷️ تگ‌های جادویی کامنت در کد
کدهای خود را در هر زبانی (جاوااسکریپت، پایتون، گو، سی‌اس‌اس و...) با تگ‌های زیر نشانه‌گذاری کنید تا بلادرنگ همگام شوند:

1. **تعریف روت‌ها با `@vibe-api`:**
   ```javascript
   // @vibe-api GET /api/users - لیست کاربران فعال سیستم را برمی‌گرداند
   ```
2. **مدیریت تسک‌ها با `@vibe-todo`:**
   ```python
   # @vibe-todo پیاده‌سازی متد احراز هویت با JWT
   ```
3. **ثبت قابلیت‌ها با `@vibe-feature`:**
   ```css
   /* @vibe-feature تم شیشه‌ای - پیاده‌سازی افکت‌های مدرن برای بخش کاربری */
   ```
4. **ثبت یادداشت‌ها با `@vibe-note`:**
   ```go
   // @vibe-note حتماً توکن‌ها به صورت HttpOnly ذخیره شوند
   ```

---

## 🛠️ راهنمای راه‌اندازی سریع

### ۱. اجرا از درون پوشه پروژه اصلی شما (پیشنهادی)
یک ترمینال در مسیر پروژه خود باز کرده و اسکریپت را صدا بزنید:
```bash
node /absolute/path/to/vibesync/vibesync.js
```

### ۲. اجرا از درون پوشه ابزار
ترمینال را در پوشه `vibesync` باز کنید و آدرس پروژه هدف را به آن بدهید:
```bash
node vibesync.js /path/to/your/project
```

### ۳. محل ذخیره‌سازی مستندات
تمام داکیومنت‌های شما به تفکیک نام پروژه در پوشه زیر ذخیره می‌شوند:
📂 `vibesync/docs/<your-project-name>/ai-context.md`

> [!IMPORTANT]
> برای شروع توسعه، کافی است فایل `ai-context.md` مربوطه را به چت هوش مصنوعی بدهید و بگویید: *"کار شماره ۱ در لیست TODO را تکمیل کن."* هوش مصنوعی بدون خطا و با دقت صد درصد آن را انجام می‌دهد!

---
*Created with 💜 by Antigravity for awesome developers and Vibe Coders.*
