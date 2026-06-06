# ApplyIQ_CBH

AI-powered internship application assistant for international students in Germany. Generates personalized cover letters, gap reports, and application tracking.

## Getting started

1. Install [Node.js](https://nodejs.org/) (v18+)
2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## User flow

| Route | Purpose |
|-------|---------|
| `/` | Landing page — product intro & how it works |
| `/onboarding` | Upload CV + optional email |
| `/verify` | Review & edit extracted CV data |
| `/profile` | View created profile |

## Tech stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- CV parsing: `pdf-parse`, `mammoth`
