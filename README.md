# Claude Certification Interactive Study & Tutorial Tool

An open-source, local-first **Node.js**, **Windows Desktop `.exe`**, and **GitHub-Pages-ready** tutorial and exam preparation workbench for Anthropic's official Claude Certification Program.

It unifies the exam blueprints, practice banks, timed mock exams, exam-day cheat sheets, and flashcard decks from [`Amey-Thakur/CLAUDE-CERTIFICATIONS`](https://github.com/Amey-Thakur/CLAUDE-CERTIFICATIONS) and [`preporato/claude-certification-guide`](https://github.com/preporato/claude-certification-guide) into a single interactive study platform.

---

## 1. What Is This Tool? (The "What")

This project is an interactive study environment covering all four official Pearson VUE-proctored Anthropic Claude certifications:

| Certification Track | Exam Code | Official Exam Format | Passing Score | List Fee | Included Platform Content |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Claude Certified Associate – Foundations** | `CCAO-F` | 60 items · 120 min | 720 / 1,000 (72%) | $99 USD | **104 Questions** (Mock Exams 1–3, 35-item Practice Bank, Preporato Set) · 7 Domains · Cheat Sheet |
| **Claude Certified Developer – Foundations** | `CCDV-F` | 53 items · 120 min | 720 / 1,000 (72%) | $125 USD | **103 Questions** (Mock Exams 1–3, 35-item Practice Bank, Preporato Set) · 8 Domains · Cheat Sheet |
| **Claude Certified Architect – Foundations** | `CCAR-F` (`CCA-F`) | 60 items · 120 min | 720 / 1,000 (72%) | $125 USD | **103 Questions** (Mock Exams 1–3, 35-item Practice Bank, Preporato Scenario Set) · 5 Domains · Cheat Sheet |
| **Claude Certified Architect – Professional** | `CCAR-P` | 63 items · 120 min | 720 / 1,000 (72%) | $175 USD | **104 Questions** (Mock Exams 1–3, 35-item Practice Bank, Preporato Set) · 7 Domains · Cheat Sheet |

### Core Modules Included
- **Interactive Domain Lessons & Architecture Sandboxes**: Step-by-step interactive walkthroughs covering Messages API streaming, Prompt Caching prefix ordering, Model Context Protocol (MCP) transports and primitives, Agent-Computer Interface (ACI) Poka-Yoke schemas, Claude Code (`CLAUDE.md` hierarchy & sub-agent context isolation), Extended Thinking continuity, and Zero-Trust Agent Security.
- **Side-by-Side Code & Schema Comparisons**: Compare **Pass Patterns (Recommended Production Code)** against **Exam Traps (Common Pearson VUE Distractors)** for every domain.
- **One-Page Exam-Day Cheat Sheets**: Instant access to the high-yield *"If You Remember Nothing Else"* rules, Scenario Decision Tables, 120-Minute Clock Strategies, and Classic Distractor Traps for each certification.
- **414-Item Practice & Mock Exam Simulator**:
  - Choose between **Mock Exam 1**, **Mock Exam 2**, **Mock Exam 3**, the **35-Item Official Blueprint Practice Bank**, the **Preporato Reference Set**, or **Domain-Specific Drills**.
  - Run in **Interactive Study Mode** (immediate answer verification and option-by-option rationales) or **Timed Proctored Simulation Mode** (2-minute/item Pearson VUE countdown clock, question flagging, and end-of-exam diagnostic breakdown).
- **245 Spaced-Repetition Flashcards**: Keyboard-driven active recall deck (`Space` to flip, `1` = Review Again, `2` = Getting There, `3` = Mastered, `←`/`→` to navigate) filterable by mastery state.
- **30-Day Study Path & Readiness Tracker**: 4-week milestone checklist mapped directly to exam domain weights and interactive lessons.

---

## 2. Why Does This Workflow Exist? (The "Why")

1. **Active Recall Beats Passive Markdown Reading**: Studying static markdown files makes it easy to accidentally glance at answers before committing to a choice. The interactive exam simulator enforces realistic Pearson VUE decision-making under a 2-minute-per-item clock and logs your historical domain scores.
2. **100% Local-First & Zero Cloud Lock-In**: No external databases, API keys, or cloud accounts are required to study. Your progress stays on your machine.
3. **Triple-Mode Portability (Node.js + Static GitHub Pages + Windows `.exe`)**:
   - Developers can run it via **Node.js (`npm run dev`)** with automatic filesystem persistence (`.study-progress.json`).
   - Teams and open-source forks can publish the static `./dist` bundle directly to **GitHub Pages** with zero backend configuration.
   - Windows users can build or install a standalone **Windows Desktop `.exe` (`Setup.exe` or `Portable.exe`)** that persists progress cleanly inside `%APPDATA%\ClaudeCertGuide\.study-progress.json`.

---

## 3. How the Workflow Works (The "How")

### A. Candidate Study Workflow

```text
┌────────────────────────────────────────────────────────────────────────────┐
│ STEP 1: Select Your Target Certification Track                             │
│ Use the Role Comparison Matrix to pick CCAO-F, CCDV-F, CCAR-F, or CCAR-P   │
└─────────────────────────────────────┬──────────────────────────────────────┘
                                      ▼
┌────────────────────────────────────────────────────────────────────────────┐
│ STEP 2: Study Interactive Modules & One-Page Exam-Day Cheat Sheet          │
│ • Step through the 3-Stage Interactive Architecture Walkthroughs           │
│ • Compare Production Pass Patterns vs. Exam Trap Anti-Patterns             │
│ • Review the "If You Remember Nothing Else" Golden Rules & Decision Table  │
└─────────────────────────────────────┬──────────────────────────────────────┘
                                      ▼
┌────────────────────────────────────────────────────────────────────────────┐
│ STEP 3: Active Recall via Flashcards & Domain Drills                       │
│ • Drill the track flashcards using keyboard shortcuts (Space, 1, 2, 3)     │
│ • Launch Study Mode practice drills by Blueprint Domain                    │
└─────────────────────────────────────┬──────────────────────────────────────┘
                                      ▼
┌────────────────────────────────────────────────────────────────────────────┐
│ STEP 4: Sit Timed Mock Exams 1, 2, and 3 (Pearson VUE Simulation)          │
│ • Switch to Timed Proctored Simulation Mode                                │
│ • Flag uncertain scenario items on Pass 1; review rationales on submission │
│ • Aim for >= 75-80% consistently (Official Pass Threshold: 720 / 1,000)    │
└────────────────────────────────────────────────────────────────────────────┘
```

### B. Hybrid Technical & Packaging Workflow

```text
┌────────────────────────────────────────────────────────────────────────────┐
│                   React 19 + TypeScript + Tailwind CSS v4 UI               │
│     (Lessons · Cheat Sheets · 414-Item Exam Engine · 245 Flashcards)       │
└─────────────────────────────────────┬──────────────────────────────────────┘
                                      │
                                      ▼
┌────────────────────────────────────────────────────────────────────────────┐
│                 Hybrid Storage Adapter (src/services/storageAdapter.ts)    │
│   Probes GET /api/health on startup & mirrors state to localStorage        │
└──────────┬──────────────────────────┼───────────────────────────┬──────────┘
           │                          │                           │
           ▼                          ▼                           ▼
┌─────────────────────┐   ┌───────────────────────┐   ┌──────────────────────┐
│ 1. Local Node Mode  │   │ 2. Windows .exe Mode  │   │ 3. Static Web Mode   │
│ (server.ts Express) │   │ (Electron / Inno .exe)│   │ (GitHub Pages /dist) │
│ ─────────────────── │   │ ───────────────────── │   │ ──────────────────── │
│ • Saves directly to │   │ • Embedded loopback   │   │ • Zero backend reqd  │
│   ./.study-progress │   │   HTTP server         │   │ • Saves in browser   │
│   .json on disk     │   │ • Saves in Windows    │   │   localStorage       │
│ • Git-ignored       │   │   %APPDATA%\Claude... │   │ • Portable JSON I/O  │
└─────────────────────┘   └───────────────────────┘   └──────────────────────┘
```

---

## 4. Setup & Installation Instructions

### Prerequisites
- **Node.js**: Version `20.x` or `22.x+` (LTS recommended)
- **npm**: Version `10.x+` (included with Node.js)

---

### Option 1: Local Node.js Setup (Recommended for Daily Study & Development)

1. **Clone the repository and install dependencies:**
   ```bash
   git clone https://github.com/amitkpconsulting-spec/claude-certification-study-tool.git
   cd claude-certification-study-tool
   npm install
   ```

2. **Start the local Node.js development server:**
   ```bash
   npm run dev
   ```
   - Opens at **`http://localhost:3000`**.
   - The Express server (`server.ts`) automatically reads and writes your study progress to `.study-progress.json` in the project root (and mirrors it to `localStorage`).
   - `.study-progress.json` is listed in `.gitignore` so your personal scores and progress are never committed to Git.

3. **Run in production Node.js mode (optional):**
   ```bash
   npm run build
   npm start
   ```

---

### Option 2: Building the Windows Executable (`.exe`) & Installer

You can package the application on Windows into either a full **NSIS Windows Setup Wizard (`Setup.exe`)**, a zero-install **Single-File Portable Executable (`Portable.exe`)**, or a **Lightweight Self-Contained Bundle (`dist-win/`)**.

#### A. One-Command Windows NSIS `Setup.exe` + `Portable.exe` (via Electron Builder)
Run the following commands in PowerShell or Command Prompt on Windows:
```powershell
npm install
npm run dist:win
```
Or run the included PowerShell script directly:
```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\build-windows-exe.ps1
```
**Output location (`.\release-win\`):**
- `Claude-Cert-Guide-nsis-0.0.0.exe` — Interactive Windows Setup Installer (lets you choose the install directory, creates Desktop and Start Menu shortcuts, and includes an uninstaller).
- `Claude-Cert-Guide-Portable-0.0.0.exe` — Standalone single-file portable Windows executable.
- Both automatically persist your progress to `%APPDATA%\ClaudeCertGuide\.study-progress.json`.

#### B. Lightweight Windows Bundle + Inno Setup Wizard (`dist-win/`)
If you prefer a lightweight Node bundle that launches in a dedicated Windows Edge/Chrome app window without bundling Chromium:
```powershell
npm run build:win
```
**Output location (`.\dist-win\`):**
- `claude-cert-server.cjs` — Single-file bundled production server (`esbuild`).
- `Launch-Claude-Cert-Guide.cmd` — Double-click launcher that sets `CLAUDE_CERT_DATA_DIR=%APPDATA%\ClaudeCertGuide`, starts the server, and opens a dedicated app window.
- `Claude-Cert-Guide-Desktop.vbs` — Silent background desktop shortcut launcher.
- You can also open **`installer/claude-cert-guide.iss`** in [Inno Setup Compiler](https://jrsoftware.org/isinfo.php) on Windows to compile `.\dist-win\` into a classic Windows `Setup.exe` wizard.

---

### Option 3: Automated Windows `.exe` Releases via GitHub Actions

This repository includes `.github/workflows/windows-installer.yml`, which automatically builds the Windows `.exe` installer on GitHub's `windows-latest` runner—even if you develop on macOS or Linux.

1. **Trigger via Git Release Tag:**
   ```bash
   git tag v1.0.0
   git push origin v1.0.0
   ```
   GitHub Actions will spin up a `windows-latest` VM, run `npm run build`, bundle the Windows server, compile the NSIS `Setup.exe` and `Portable.exe` installers, and attach the `.exe` files directly to your **GitHub Release**.

2. **Trigger Manually Anytime:**
   - Go to your repository on GitHub -> **Actions** tab -> **Build Windows Executable Installer** -> click **Run workflow**.
   - Download the compiled `Claude-Cert-Guide-Windows-Installer` zip artifact directly from the completed workflow summary page.

---

### Option 4: Publishing as a Static Site on GitHub Pages

Because the storage adapter automatically falls back to `localStorage` + JSON File Export/Import when no Node backend is present, the app can be hosted on GitHub Pages as a 100% static site:

1. **Build the static production bundle:**
   ```bash
   npm run build
   ```
2. **Deploy `./dist` to GitHub Pages:**
   - Configure GitHub Pages in your repository **Settings -> Pages** to deploy from GitHub Actions or publish the `./dist` folder using `npx gh-pages -d dist`.

---

### Option 5: Deploying to Vercel via Vercel CLI (`vercel deploy`)

This project includes [`vercel.json`](./vercel.json), [`.vercelignore`](./.vercelignore), and an automated pre-deployment check script ([`scripts/check-vercel.mjs`](./scripts/check-vercel.mjs)) configured according to the [Vercel CLI Deploy Documentation](https://vercel.com/docs/cli/deploy).

1. **Run the automated Vercel pre-deployment verification checks:**
   ```bash
   npm run check:vercel
   ```
   This script validates `vercel.json` schema and SPA rewrite rules, verifies `.vercelignore` exclusions, checks hybrid storage fallback compatibility, runs `tsc --noEmit`, executes `vite build`, and audits `./dist` output bundle sizes.

2. **Deploy a Preview URL with Vercel CLI:**
   ```bash
   npx vercel deploy
   # Or run checks + preview deploy in one command:
   npm run deploy:vercel:preview
   ```

3. **Deploy to Production with Vercel CLI:**
   ```bash
   npx vercel deploy --prod
   # Or run checks + production deploy in one command:
   npm run deploy:vercel:prod
   ```

4. **Prebuilt Local Deployment (Optional CI/CD Workflow):**
   ```bash
   npx vercel pull --yes --environment=production
   npx vercel build --prod
   npx vercel deploy --prebuilt --prod
   ```

---

## 5. Project Structure & NPM Scripts

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the local Express + Vite server on `http://localhost:3000` with disk sync to `.study-progress.json` |
| `npm run build` | Builds the static frontend bundle into `./dist` (Vercel & GitHub Pages ready) |
| `npm run check:vercel` | Runs automated pre-flight checks (`vercel.json`, `.vercelignore`, TypeScript, Vite build, and `./dist` audit) |
| `npm run deploy:vercel:preview` | Runs `check:vercel` and deploys a preview build via `npx vercel deploy` |
| `npm run deploy:vercel:prod` | Runs `check:vercel` and deploys to production via `npx vercel deploy --prod` |
| `npm run build:win` | Builds `./dist` and bundles the standalone Windows server + launchers into `./dist-win` |
| `npm run dist:win` | Builds the full Windows Desktop NSIS `Setup.exe` installer and `Portable.exe` into `./release-win` |
| `npm start` | Runs the production Node.js server (`node server.ts`) on port `3000` |
| `npm run lint` | Runs `tsc --noEmit` to validate TypeScript types across the entire project |
| `npm run clean` | Removes generated build directories (`dist`, `dist-win`, `release-win`) |

### Key Files & Directories

- `vercel.json` & `.vercelignore` — Vercel CLI build configuration, SPA routing rewrites, immutable asset caching headers, and upload exclusions.
- `scripts/check-vercel.mjs` — Pre-deployment diagnostic and build verification runner for Vercel CLI.
- `server.ts` — Local Node.js Express server with `/api/health` and `/api/progress` endpoints and `%APPDATA%` Windows path resolution.
- `src/data/tracks.ts` — Official exam blueprints, domain weightings, and one-page Exam-Day Cheat Sheets for `CCAO-F`, `CCDV-F`, `CCAR-F`, and `CCAR-P`.
- `src/data/lessons.ts` — Interactive domain lessons, 3-stage architecture flow walkthroughs, and Pass vs. Exam Trap code comparisons.
- `src/data/questions.ts` — 414 scenario questions (Mock Exams 1, 2, 3, Practice Banks, and Preporato reference sets).
- `src/data/flashcardsAndSchedule.ts` — 245 flashcards and 30-day study schedule milestones.
- `src/services/storageAdapter.ts` — Hybrid persistence engine syncing between local Node disk storage and browser `localStorage`.
- `electron/main.cjs` & `electron-builder.json` — Windows Desktop application wrapper and NSIS/Portable `.exe` configuration.
- `scripts/bundle-win-server.mjs` & `scripts/build-windows-exe.ps1` — Windows standalone bundler and PowerShell packaging scripts.
- `installer/claude-cert-guide.iss` — Inno Setup Windows installer script.
- `.github/workflows/windows-installer.yml` — Automated GitHub Actions workflow for building Windows `.exe` installers on `windows-latest`.

---

## 6. Contact, Repository & Credits

- **Contact & Consulting**: [technoscope.co.in](https://technoscope.co.in)
- **GitHub Repository**: [https://github.com/amitkpconsulting-spec/](https://github.com/amitkpconsulting-spec/)
- **Upstream Curriculum References**:
  - [`Amey-Thakur/CLAUDE-CERTIFICATIONS`](https://github.com/Amey-Thakur/CLAUDE-CERTIFICATIONS) — Official exam blueprint mappings, Exam-Day Cheat Sheets, Mock Exams 1–3, 35-item Practice Question Banks, and Flashcards.
  - [`preporato/claude-certification-guide`](https://github.com/preporato/claude-certification-guide) — Structural study path reference and scenario practice sets.

---

**Maintained by [technoscope.co.in](https://technoscope.co.in) · GitHub: [https://github.com/amitkpconsulting-spec/](https://github.com/amitkpconsulting-spec/)**

