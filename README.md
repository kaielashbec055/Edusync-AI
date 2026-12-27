# 🎓 EduSync AI — Smart School ERP & Connected Ecosystem

[![Vite](https://img.shields.io/badge/Vite-8.1-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-20.0-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4.21-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![Prisma](https://img.shields.io/badge/Prisma-5.20-2D3748?style=for-the-badge&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.0-0055FF?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)

> **Tagline**: *Every Child. Every Moment. Connected.*

DEMO VIDEO LINK : https://drive.google.com/file/d/1Xbd5KgqhpMXlXjV4QaQ_L0top3oUjqRf/view?usp=sharing

---

## 🚨 The Problem

Traditional educational ERP systems suffer from several critical shortcomings:
1. **Disconnected Persons & Siloed Communication**: Parents, students, teachers, and admins use separate fragmented tools, creating delays and lack of transparency.
2. **Homework vs. Assessment Confusion**: Platforms mix homework with formal exams and lack clean submission tracking, teacher draft generation, and privacy controls.
3. **Safety & Transport Anxiety**: Parents lack real-time visibility into their child's school bus location, trip status, or gate check-out validation.
4. **Opaque Academic, Attendance & Wellness Insights**: Parents rarely receive structured attendance dropdowns, diagnostics explaining *why* their child feels down, or early warnings on subject decline.
5. **Static Fee Portals & Monolingual UI**: Fees don't adjust per student standard, and non-English speakers are left behind.

---

## 💡 The Proposed Solution: EduSync AI

**EduSync AI** is a unified, full-stack, AI-driven School ERP platform connecting Students, Parents, Teachers, and Admins in real time.

### Key Highlights & Latest Enhancements:
- **Clean Authentication & 4-Role Quick Demo Access**:
  - Sign In and Register forms start empty (no pre-filled credentials) with show/hide password toggle.
  - **Quick Demo Access** buttons for all 4 roles (**Student Demo**, **Parent Demo**, **Teacher Demo**, **Admin Demo**) that enter each dashboard straight.
  - Profile onboarding displays two clear choice blocks: **Already Registered → Enter Dashboard** and **Are You a New User? → Create New Profile**.
- **Site-Wide 5-Language Localization Engine**:
  - Live language switcher in **Settings** and on the **Landing Page** supporting **English, Telugu (తెలుగు), Hindi (हिन्दी), Tamil (தமிழ்), and Malayalam (മലയാളം)**.
  - Persists across sessions via `localStorage` and updates menus, navbar, landing page, dashboards, and AI assistant labels.
- **Role-Specific Notifications Center**:
  - Dedicated **Notifications** block in the **Menu** for all 4 roles with unread badges.
  - Clicking any notification marks it read and navigates directly to its source block (e.g., *Homework & Tests*, *Attendance Marker*, *Fee Portal & Receipts*, *Safety & Bus Tracker*, *Academic Progress Report*).
- **Student Portal — Homework, Tests & Dropdown Attendance Report**:
  - Dual dedicated columns for **Homework Assignments** (submission modal + file attachment) and **Tests & Assessments** (Class, Unit, Weekly, Monthly, Home, Model, Internal tests with teacher publishing privacy gates).
  - View published AI-generated practice/test questions directly inside test cards.
  - Dedicated **Attendance** block (plus clickable `View →` on the dashboard Attendance card) with collapsible **Month-by-Month**, **Subject-Wise**, and **Absent/Leave History** dropdowns.
  - Clean streamlined Navbar & Hero banner.
- **Teacher Portal — Dedicated Attendance Marker & AI Draft Generator**:
  - Separate **Attendance Marker** supporting **Class Teacher Mode** (*My Class* + *Other Class Substitute / CT Leave Coverage*) and **Subject Teacher Mode** (period-wise attendance) with live Total/Present/Absent counts.
  - **Homework & Tests Hub**: Completion Tracker (student-by-student status + Publish Results), Live Post Homework/Test forms synced to student dashboards, and **AI Test/Homework Draft Generator** (generate editable MCQ/Short Answer/Analytical questions from any prompt, copy/download `.txt`, or publish directly to students).
  - **Teacher Wellness Hub**: Educator-focused sentiment monitor and burnout guidance.
- **Parent Portal — Academic Progress, Attendance Dropdowns, Wellness Diagnostics & Standard Fees**:
  - **Central Academic Progress Report**: Homework stats, test performance, teacher remarks, monthly PDF report export, and collapsible **Attendance Details** dropdowns.
  - **Child Wellness Pulse**: Diagnostic report identifying root-cause triggers, symptoms, AI assessment, and parent recommendations.
  - **Multi-Child Standard-Based Fee Portal & Receipts**: Grade-adaptive tuition schedules with printable receipts.
  - Campus SOS / Emergency SOS controls removed from the Parent portal for a calm, focused experience.
- **Admin Command Center**:
  - Institution KPIs, active transport fleet monitor, emergency broadcast console, and circular distribution (*School-Wide Mood Trends* removed from Admin menu).
- **Upgraded 24/7 Universal AI Assistant**:
  - Role-specific quick prompts (Student, Parent, Teacher, Admin), live typing indicator, auto-scroll, math solver, homework/test help, attendance, bus tracking, fees, wellness, and language help.

---

## 🛠️ Complete Tech Stack

### Frontend (Web Client)
- **Core**: React 19, TypeScript, Vite 8
- **Styling**: Tailwind CSS v4, Custom 3D Claymorphism tokens (`.clay-card`, `.glow-purple`)
- **Animations**: Framer Motion v12
- **Internationalization**: Reactive `LanguageContext` (English, Telugu, Hindi, Tamil, Malayalam)
- **Icons & Data Viz**: Lucide React, Recharts

### Backend (REST API Server)
- **Runtime & Language**: Node.js (>=18.18), TypeScript, Express.js
- **Database & ORM**: PostgreSQL, Prisma 5 ORM
- **Authentication**: JWT with Role-Based Access Control (RBAC)
- **Real-Time Communication**: Socket.IO (bus telemetry, chat, alerts)
- **File Uploads**: Multer

---

## 📁 Repository Directory Structure

```
Edusync-AI/
├── backend/                       # Node.js + Express + Prisma API Backend
│   ├── prisma/                    # Database schema & seed script
│   ├── src/
│   │   ├── controllers/           # API request handlers
│   │   ├── middleware/            # Auth, validation, error handling
│   │   ├── routes/                # REST API endpoint definitions
│   │   ├── services/              # Business logic & AI engine
│   │   ├── sockets/               # Socket.IO handlers
│   │   └── server.ts              # Express server entry point
│   ├── package.json               # Backend dependencies & scripts
│   └── tsconfig.json              # Backend TypeScript config (compiles src -> dist)
├── src/                           # React 19 + TypeScript Frontend
│   ├── components/
│   │   ├── ai/                    # Role-aware Floating AI Assistant
│   │   ├── dashboards/            # Student, Parent, Teacher & Admin views
│   │   ├── fees/                  # Standard-based Fee Portal & Receipts
│   │   ├── layout/                # Navbar, Sidebar ("Menu")
│   │   ├── modules/
│   │   │   ├── academics/         # Parent Academic Progress Report & Dropdown AttendanceReport
│   │   │   ├── communication/     # Real-time chat & Announcements
│   │   │   ├── landing/           # Multilingual Landing Page & AuthModal (4 demo buttons)
│   │   │   ├── learning/          # Homework & Assessments Hub, Quizzes
│   │   │   ├── notifications/     # Role-specific NotificationsPage with deep navigation
│   │   │   ├── safety/            # Live Bus GPS & Digital Gate Pass
│   │   │   ├── teacher/           # AttendanceMarker (CT/Subject/Substitute) & TeacherHomeworkAndTests (AI Draft Generator)
│   │   │   └── wellness/          # WellnessDashboard & ParentChildWellnessReport
│   │   ├── profile/               # ProfileCreationPage (2 choice blocks), ProfileViewPage, LanguageSelectionScreen
│   │   └── settings/              # SettingsPage & Language Switcher
│   ├── context/                   # AppContext, ChatContext, LanguageContext
│   ├── mockData/                  # Standalone fallback data (incl. role-based notifications)
│   ├── services/                  # API Client & intelligent fallback handlers
│   ├── translations/              # Full dictionaries (EN, TE, HI, TA, ML)
│   └── types/                     # TypeScript interfaces
├── package.json                   # Frontend dependencies & scripts
└── README.md                      # Project documentation
```

---

## 🚀 Getting Started Locally

### Prerequisites
- **Node.js**: v18.18.0 or higher
- **npm**: v9.0.0 or higher

### 1. Frontend Installation & Running

```bash
git clone https://github.com/kaielashbec055/Edusync-AI.git
cd Edusync-AI
npm install
npm run dev
```
Open `http://localhost:5173`.

### 2. Backend Build & Running

```bash
cd backend
npm install
npm run build   # Compiles TypeScript (src/ -> dist/server.js)
npm start       # Starts production server on http://localhost:5000
```
Or for hot-reload development:
```bash
npm run dev
```

> **Note (Fixed `dist/server.js` Build Issue):** `backend/tsconfig.json` previously included `prisma/seed.ts` outside `rootDir: "src"`, preventing `tsc` from emitting `dist/server.js`. This has been fixed so `npm run build` compiles cleanly and `npm start` launches `dist/server.js` without errors.

---

## 🌐 Repository & Deployment

- **Repository**: [https://github.com/kaielashbec055/Edusync-AI](https://github.com/kaielashbec055/Edusync-AI)
- **Workflow**: `.github/workflows/deploy.yml`

---

## 📄 License

This project is licensed under the MIT License.
