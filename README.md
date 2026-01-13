# Stubbly.ai - Student UI

A premium, pixel-perfect student interface for the Stubbly.ai AI education platform.

## Features

- **Study Buddy** - Main dashboard with document upload and project creation
- **AI Tutor** - ChatGPT-like interface for AI-powered learning assistance
- **Study Plan** - Study schedule management and progress tracking
- **Library** - Project management with detailed project cards
- **Progress** - Learning analytics and activity dashboard
- **Settings** - User profile and account management

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Lucide React** (Icons)

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Study Buddy (home)
│   ├── ai-tutor/          # AI Tutor page
│   ├── study-plan/        # Study Plan page
│   ├── library/           # Library/Projects page
│   ├── progress/          # Progress page
│   ├── settings/          # Settings page
│   └── instructors/       # My Instructors placeholder
├── components/
│   ├── Layout.tsx         # Main layout wrapper
│   ├── Sidebar.tsx        # Persistent sidebar navigation
│   ├── AtomIcon.tsx       # Custom atom icon component
│   ├── ProjectModal.tsx   # Project creation modal
│   └── pages/             # Page-specific components
└── globals.css            # Global styles
```

## Design System

- **Primary Color**: Purple (#8b5cf6)
- **Background**: Light gray (#f9fafb)
- **Cards**: White with soft shadows
- **Typography**: Clear hierarchy with calm, academic tone
- **Spacing**: Generous padding and margins
- **Animations**: Subtle fade-in and slide-up transitions

## Notes

- This is a **UI-only implementation** with placeholder data
- No backend or real AI functionality
- All interactions are visual only
- Designed for desktop-first (responsive design can be added later)

