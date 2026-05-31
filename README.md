# InterviewAI Pro

> A premium AI-powered interview preparation platform built with Next.js 15, Google Gemini API, and a world-class dark design system.

![InterviewAI Pro](https://img.shields.io/badge/Next.js-15-black?logo=next.js) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?logo=tailwind-css) ![Gemini AI](https://img.shields.io/badge/Google-Gemini-4285F4?logo=google)

## ✨ Features

- 🤖 **AI Interview Simulation** — Role-specific questions powered by Google Gemini 2.0
- 💬 **Premium Chat Interface** — Typing animations, progress tracking, elegant UI
- 📊 **Analytics Dashboard** — Radar charts, animated counters, category breakdowns
- 📋 **Professional Report** — Printable/downloadable PDF interview report
- 🎯 **Hiring Readiness Score** — Clear assessment from "Strong Yes" to "Strong No"
- 🔄 **Mock Fallback Mode** — Fully functional without an API key
- 📱 **Fully Responsive** — Optimized for all screen sizes

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment (Optional)

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your Gemini API key:

```
GEMINI_API_KEY=your_api_key_here
```

> **No API key?** The app works perfectly with realistic mock data. Skip this step for demos.

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 🌐 Deployment on Vercel

### One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Manual Deployment

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → Import your repo
3. Add environment variable: `GEMINI_API_KEY` (optional)
4. Click **Deploy**

## 🗺️ Application Flow

```
Landing Page (/) 
    → Setup (/setup) — Name, Role, Skills, Experience
        → Interview (/interview) — AI Chat with 5 questions
            → Results (/results) — Analytics Dashboard
                → Report (/report) — Professional PDF Report
```

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 15 (App Router) | Framework |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Framer Motion | Animations |
| Recharts | Data visualization |
| Google Gemini API | AI engine |
| Lucide React | Icons |
| Sonner | Toast notifications |

## 🎨 Design System

- **Theme**: Premium dark with deep navy background (`#020B18`)
- **Accents**: Purple (`#8B5CF6`) + Blue (`#3B82F6`) gradients
- **Cards**: Glassmorphism with backdrop blur
- **Typography**: Outfit (headings) + Inter (body)
- **Animations**: Framer Motion throughout

## 📁 Project Structure

```
app/
├── api/interview/
│   ├── questions/route.ts    # Question generation API
│   └── evaluate/route.ts     # Evaluation API
├── setup/page.tsx            # Interview setup form
├── interview/page.tsx        # AI chat interview
├── results/page.tsx          # Analytics dashboard
├── report/page.tsx           # Printable report
└── page.tsx                  # Landing page

components/
├── landing/LandingComponents.tsx   # All landing sections
└── shared/Navbar.tsx               # Navigation

lib/
├── gemini.ts    # Gemini API + mock fallback
├── types.ts     # TypeScript interfaces
└── utils.ts     # Helper functions
```

## 🔑 Getting a Gemini API Key

1. Visit [Google AI Studio](https://aistudio.google.com/)
2. Sign in with your Google account
3. Click **Get API Key** → Create API key
4. Copy and add to `.env.local`

## 📄 License

MIT © 2025 InterviewAI Pro
