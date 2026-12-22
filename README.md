# PersonalSite-v2 ✨

<div align="center">
  <img src="public/assets/preview-1.png" alt="PersonalSite-v2 Preview 1" width="400" />
  <img src="public/assets/preview-3.png" alt="PersonalSite-v2 Preview 2" width="400" />
</div>

A modern, animated personal portfolio website built with **Next.js 16**, **TypeScript**, and **Tailwind CSS v4**. Features an intro loader animation, particle system, smooth section transitions, and dynamic content management via Sanity CMS.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-purple?logo=framer)
![Sanity CMS](https://img.shields.io/badge/Sanity_CMS-Latest-f03e2f?logo=sanity)

## Features

- **Orbital Intro Loader** — GSAP-powered preloader with orbital progress ring and frosted blinds reveal
- **Particle & Scroll Motion** — Starfield canvas, horizontal skills-to-projects layout, and smooth GSAP/Framer Motion transitions
- **Dynamic Projects** — Sanity CMS-powered showcase with preview frame, mobile tap-to-view cue, and portal detail modal
- **Experience & Contact** — Interactive drag-to-scroll timeline and working contact form with Resend & pixel-morph particles
- **Responsive Minimal Chrome** — Adaptive desktop/mobile navigation with dynamic dark/light theming

## Tech Stack

| Category       | Technology                                    |
| -------------- | --------------------------------------------- |
| Framework      | Next.js 16 (App Router)                       |
| Language       | TypeScript 5                                  |
| Styling        | Tailwind CSS v4, CSS Custom Properties        |
| Animations     | GSAP, Framer Motion / Motion, ScrollTrigger  |
| CMS            | Sanity CMS                                    |
| UI Components  | Radix UI, Shadcn UI, Lucide Icons             |
| Email          | Resend (via Server Actions)                   |
| Theme          | next-themes                                   |
| Font           | Inter (Google Fonts)                          |

## Project Structure

```text
personalsite-v2/
├── app/                # App Router pages, server actions & Sanity Studio (/studio)
├── components/
│   ├── layout/         # Intro loader, minimal chrome & horizontal wrapper
│   ├── sections/       # Hero, skills, projects & contact sections
│   └── ui/             # Reusable UI components & StarField canvas
├── hooks/              # Custom React & GSAP hooks
├── lib/                # Constants, data, particle bridge & animation utilities
├── sanity/             # Sanity client, GROQ queries & schemas
├── types/              # TypeScript type definitions
└── public/             # Static assets
```


## Getting Started

### Prerequisites

- **Node.js** 18 or later
- **npm** (or yarn / pnpm)
- **Sanity Account** (for CMS features)

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/dvsalmah/personalsite-v2.git
   cd personalsite-v2
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env.local` file in the root directory:

   ```env
   NEXT_PUBLIC_SANITY_PROJECT_ID=your_sanity_project_id
   NEXT_PUBLIC_SANITY_DATASET=production
   SANITY_API_TOKEN=your_sanity_api_token
   RESEND_API_KEY=your_resend_api_key
   ```

4. **Run the development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

### Sanity Studio

Access Sanity CMS at [http://localhost:3000/studio](http://localhost:3000/studio)

### Build for Production

```bash
npm run build
npm start
```

## License

[MIT License](LICENSE) — take inspiration, just keep the credit.


---

Built with ❤️ by **Dealova Nabila** 
