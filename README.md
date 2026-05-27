# 📚 StudyRoom — Collaborative Study Platform

<div align="center">

![StudyRoom Banner](https://img.shields.io/badge/StudyRoom-Collaborative%20Learning-6c63ff?style=for-the-badge&logo=react&logoColor=white)

[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Firebase](https://img.shields.io/badge/Firebase-Firestore%20%2B%20Auth-FFCA28?style=flat-square&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)](https://vercel.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)](LICENSE)

**A real-time collaborative study platform where students can create virtual study rooms, track focus sessions, and stay accountable together.**

[🌐 Live Demo](#) · [📋 Report Bug](../../issues) · [✨ Request Feature](../../issues)

</div>

---

## 📖 Table of Contents

- [About the Project](#about-the-project)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Firebase Setup](#firebase-setup)
- [Deployment](#deployment)
- [Screenshots](#screenshots)
- [Additional Features](#additional-features)

---

## 🎯 About the Project

StudyRoom solves a real problem: students preparing for exams or interviews struggle to stay consistent while studying alone. Existing tools lack focused collaboration and accountability features built specifically for group study.

StudyRoom provides a structured, distraction-free environment where users can:
- Study together in real-time virtual rooms
- Stay accountable with synced Pomodoro timers
- Track their study streaks and progress
- Communicate without leaving the study environment

---

## ✨ Features

### 🔐 Authentication
- Email/password signup and login
- Google OAuth one-click sign-in
- Protected routes — unauthenticated users redirected to login
- Persistent sessions via Firebase Auth

### 🏠 Study Rooms
- Create public or private study rooms with subject tags
- Browse and join available public rooms
- Invite others via shareable room link
- Real-time participant list with online/offline presence indicators
- Room status display — idle, active session, on break

### ⏱️ Synced Session Timer
- Pomodoro-style timer: 25 min focus / 5 min break (configurable)
- Timer state synced across all participants in real-time via Firestore
- Only room owner can start, pause, or stop the timer
- Automatic session logging when a session ends
- Break reminder toast notifications

### 💬 Room Chat
- Real-time chat with message history persisted after session ends
- Quick emoji reactions (👍 🔥 💯 😂 🎯 ✅)
- Auto-scroll to latest messages
- Send on Enter key

### 📊 Activity Dashboard
- Total study hours and current streak tracker
- Daily study time bar chart (last 7 days) via Recharts
- 12-week GitHub-style activity heatmap
- Recent sessions history with room name, date, and duration
- Per-room session breakdown

### 🌟 Bonus Features
- Focus Mode — hides chat, shows only the timer for deep work
- Room subject tags with filter on home page
- Session notes — jot down notes during a session, saved to profile
- Shareable room links — copy to clipboard in one click

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend Framework | React 18 + Vite |
| Styling | Tailwind CSS v4 |
| State Management | Zustand |
| Routing | React Router v6 |
| Forms | React Hook Form |
| Animations | Framer Motion |
| Backend / Database | Firebase Firestore |
| Authentication | Firebase Auth |
| Charts | Recharts |
| Icons | Lucide React |
| Notifications | React Hot Toast |
| Date Utilities | date-fns |
| Deployment | Vercel |

---

## 📁 Project Structure

```
study-room/
├── public/
├── src/
│   ├── components/
│   │   ├── auth/
│   │   │   └── AuthLayout.jsx        # Shared wrapper for auth pages
│   │   ├── room/
│   │   │   ├── RoomCard.jsx          # Room preview card on Home
│   │   │   ├── ParticipantList.jsx   # Left sidebar with presence
│   │   │   └── RoomHeader.jsx        # Room top bar
│   │   ├── chat/
│   │   │   ├── ChatPanel.jsx         # Full chat UI
│   │   │   └── ChatMessage.jsx       # Individual message bubble
│   │   ├── timer/
│   │   │   └── StudyTimer.jsx        # Synced Pomodoro timer
│   │   └── dashboard/
│   │       ├── StatsCard.jsx         # Individual stat card
│   │       ├── ActivityHeatmap.jsx   # 12-week heatmap grid
│   │       └── StudyChart.jsx        # Weekly bar chart
│   ├── hooks/
│   │   ├── useAuth.js                # Firebase auth state listener
│   │   ├── useRoom.js                # Room data + realtime listener
│   │   ├── useTimer.js               # Timer logic synced to Firestore
│   │   ├── useChat.js                # Chat messages realtime listener
│   │   └── usePresence.js            # Online/offline presence tracking
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Home.jsx
│   │   ├── Room.jsx
│   │   └── Dashboard.jsx
│   ├── store/
│   │   └── authStore.js              # Zustand global auth state
│   ├── firebase/
│   │   └── config.js                 # Firebase initialization
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env                              # Environment variables (not committed)
├── .gitignore
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── README.md
```

---


## 📸 Screenshots

> *(Add screenshots here after deployment)*

| Page | Preview |
|---|---|
| Login | — |
| Home / Room List | — |
| Study Room | — |
| Dashboard | — |

---

## 🌟 Additional Features

These features go beyond the base requirements and were added to improve the user experience:

| Feature | Description |
|---|---|
| 🎯 Focus Mode | Hides chat panel to eliminate distractions during sessions |
| 🗺️ Activity Heatmap | GitHub-style 12-week contribution grid showing study consistency |
| 📝 Session Notes | Users can write notes during a session, saved to their profile |
| 🔗 Shareable Links | Copy room URL to clipboard with one click |
| 🔔 Break Reminders | Toast notification when a Pomodoro session ends |
| 🏷️ Subject Filters | Filter rooms by subject tag on the home page |

---

## 👩‍💻 Author

**Sakshi** — B.Tech Information Technology, ABES Engineering College  
[![GitHub](https://img.shields.io/badge/GitHub-sakshiv3107-181717?style=flat-square&logo=github)](https://github.com/sakshiv3107)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=flat-square&logo=linkedin)](https://linkedin.com/in/your-profile)

---

## 📄 License

This project is licensed under the MIT License.
