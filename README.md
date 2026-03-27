# CRM Dashboard

A production-quality CRM dashboard built with Next.js App Router, featuring KPI cards, charts, pipeline visualization, activity feed, and task management.

## Tech Stack

- **Next.js** (App Router) + **React** + **TypeScript** (strict mode)
- **Tailwind CSS** with a full design token system (light & dark)
- **shadcn/ui** primitives (Button, Badge, Card, Checkbox, etc.)
- **Recharts** for area charts, sparklines
- **Jotai** for state management (async atoms, derived atoms, loadable pattern)
- **Framer Motion** for animations
- **Sonner** for toast notifications
- **next-themes** for theme support

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Structure

```
src/
├── app/dashboard/page.tsx        # Dashboard page
├── components/
│   ├── ui/                       # shadcn/ui primitives
│   ├── layout/sidebar/           # Sidebar navigation
│   └── pages/dashboard/          # Dashboard feature components
├── hooks/                        # Custom hooks
├── lib/                          # Mock API, data, utilities
├── store/                        # Jotai atoms (async + derived)
└── types/                        # TypeScript interfaces
```

## Highlights

- Pixel-perfect Figma implementation with design system tokens
- Responsive layout (mobile drawer, tablet, desktop)
- Dual-area revenue chart, animated pipeline bars, sparkline KPIs
- Toast system with undo/retry actions
- Skeleton loading states with simulated API latency
- Keyboard-navigable date filter tabs (arrow keys, ARIA roles)
- Animated number transitions on KPIs and revenue
- Clean component architecture with barrel exports
