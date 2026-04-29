# WinAdmin Mastery Roadmap

An interactive, gamified learning platform for Windows Administrators targeting **₹8–12 LPA Wintel / Hybrid Identity roles**.

Built like [roadmap.sh](https://roadmap.sh) but with real labs, quizzes, interview prep, and a full XP/badge progression system — all running locally in your browser with no account needed.

![React](https://img.shields.io/badge/React-18-61dafb?logo=react) ![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript) ![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite) ![Tailwind](https://img.shields.io/badge/Tailwind-v4-06b6d4?logo=tailwindcss)

## What's inside

**18 modules across 5 tracks:**

| Track | Modules |
|-------|---------|
| 1 — Core Windows Server | WS2022 Setup, Active Directory, Group Policy, DNS/DHCP, File Services/DFS, Storage/iSCSI |
| 2 — Automation & Scripting | PowerShell Foundations, PowerShell for Admins, DSC |
| 3 — Virtualization & HA | Hyper-V, Failover Clustering, Backup & DR |
| 4 — Security, Patching, PKI | WSUS/Patching, AD CS/PKI, BitLocker/LAPS/Security |
| 5 — Cloud & Hybrid Identity | Entra ID, Entra Connect/MFA/CA, Intune/M365 |

**Each module has 7 tabs:**
- **Overview** — objectives + why it matters for interviews
- **Resources** — real YouTube videos (thumbnail cards), MS Learn paths, blogs
- **Labs** — step-by-step hands-on labs with PowerShell commands
- **Quiz** — multiple-choice knowledge check (must pass to complete module)
- **Interview** — model answers for senior Wintel interview questions
- **Notes** — markdown editor with live preview
- **Project** — mini capstone deliverable per module

**Gamification:**
- XP points for labs, quiz, interview prep, notes
- 6 levels (Apprentice → Grand Master)
- 18 unique SVG badges — one per module
- Streak counter, confetti on module completion
- Grand Master badge (PNG download + LinkedIn share) on completing all 18

**Dashboard:** XP chart, module progress, activity heatmap, resume bullet generator, JSON export/import, dark/light mode.

## Quick start

```bash
git clone https://github.com/Naman-Richhariya/winadmin-roadmap.git
cd winadmin-roadmap
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

> **Requirements:** Node.js 18+ and npm 9+

## Tech stack

React 18 · Vite 8 · TypeScript strict · Tailwind CSS v4 · React Flow · Framer Motion · Recharts · react-syntax-highlighter · react-markdown · canvas-confetti · localStorage (zero backend)

## Build for production

```bash
npm run build   # output → dist/
```

Deploy to Vercel, Netlify, or any static host. A `vercel.json` is included for SPA routing.

## Contributing

PRs welcome. If a YouTube link is broken or an MS Learn URL has moved, open an issue or submit a fix to the files in `src/data/`.

## License

MIT
