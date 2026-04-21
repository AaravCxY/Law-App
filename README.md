# ⚖️ Know Your Constitution

> **Indian laws, rights & legal procedures — explained in plain language for every citizen.**
> 
🔗 **Live Demo:** [law-app777.netlify.app](https://law-app777.netlify.app)

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38B2AC?logo=tailwind-css&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-Auth%20%2B%20Firestore-FFCA28?logo=firebase&logoColor=black)
![License](https://img.shields.io/badge/license-MIT-green)
---
📖 About

Know Your Constitution is a citizen-focused web application designed to simplify Indian law. Legal information is often complex and inaccessible, leaving people unsure of their rights in everyday situations.

This platform translates laws — including IPC sections, BNS provisions, consumer rights, and cyber laws — into clear, practical, and easy-to-understand language, supported by real-life examples and actionable guidance.

It empowers users to quickly understand:

What law applies to their situation
What rights they currently have
What steps they should take next
✨ Features
Feature	Description
🔍 Law Search	Search legal sections in simple language with explanations, examples, and consequences.
🧭 Situations Guide	Step-by-step help for real-life scenarios like police stops, arrests, or disputes.
📝 FIR Guide	Complete guidance on filing an FIR, including rights and escalation steps.
🚨 Scam Detector	Analyze suspicious messages or calls and identify potential fraud risks.
📑 Legal Templates	Ready-to-use documents such as RTI applications and complaint letters.
🧠 Explain My Case	Get relevant laws and actions by describing your situation in plain language.
🎯 Quiz	Improve legal awareness through quick interactive questions.
📰 Feed	Stay updated with important legal changes and rights awareness.
🔖 Bookmarks & Dashboard	Save and track important laws and searches.
📞 Helpline Directory	Quick access to emergency and legal support contacts.
🛠️ Tech Stack
Frontend: React 18 + Vite 5 + JavaScript (JSX)
Styling: Tailwind CSS v3 + shadcn/ui
Routing: React Router v6
Backend & Auth: Firebase + Firestore
State Management: TanStack Query
Icons: Lucide React
Notifications: Sonner + shadcn toast
🚀 Getting Started
Prerequisites
Node.js 18+
npm / pnpm / bun
### Installation
```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/know-your-constitution.git
cd know-your-constitution
# 2. Install dependencies
npm install
# 3. Start the dev server
npm run dev
```
Open [http://localhost:8080](http://localhost:8080) in your browser.
### Available Scripts
| Command | Purpose |
|---|---|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview the production build |
| `npm run test` | Run Vitest tests |
| `npm run lint` | Run ESLint |
---
## 🔑 Firebase Setup
This project uses Firebase for authentication (email/password) and Firestore (bookmarks + search history).
The web config in `src/services/firebase.js` is **publishable** and safe to commit. To use your own Firebase project:
1. Create a project at [console.firebase.google.com](https://console.firebase.google.com).
2. Enable **Authentication → Email/Password**.
3. Create a **Cloud Firestore** database.
4. Copy your web config into `src/services/firebase.js`.
5. Add the following Firestore rules to protect user data:
```js
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```
---
## 📁 Project Structure
```
src/
├── components/      # Reusable UI (Navbar, Footer, LawCard, shadcn/ui)
├── context/         # AuthContext (Firebase auth state)
├── data/            # Static datasets — laws, situations, templates, quiz, feed
├── hooks/           # Custom React hooks
├── lib/             # Utilities & legal logic
├── pages/           # Route pages (Home, LawSearch, ScamDetector, …)
├── services/        # Firebase + Firestore wrappers
└── main.jsx         # App entry
```
---
## 🌐 Deployment
The live demo is hosted on **Netlify**: [law-app777.netlify.app](https://law-app777.netlify.app)
To deploy your own copy:
```bash
npm run build
# then drag the `dist/` folder to Netlify, or connect the repo for CI deploys
```
Build settings for Netlify:
- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **SPA redirect:** add `/*  /index.html  200` in `public/_redirects`
---
⚠️ Disclaimer

This application is intended for informational and educational purposes only and does not constitute legal advice. Laws and interpretations may change, and individual cases can vary. For specific legal concerns, please consult a qualified legal professional or the appropriate authorities.

---
```bash
# Fork → create a branch → commit → push → open PR
git checkout -b feat/add-bns-section-103
```
Ideas to contribute:
- More IPC / BNS sections
- Hindi & regional language translations
- Additional real-life situations
- Improved scam-detection patterns
- Accessibility improvements
---
<p align="center">
  <strong>Know your rights. Know your law. Know your Constitution. 🇮🇳</strong><br/>
  <a href="https://know-your-constitution.netlify.app">🔗 Try the live app →</a>
</p>
