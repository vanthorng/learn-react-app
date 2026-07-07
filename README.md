# Learn React App — 11 Polish and Deploy

This branch polishes the capstone project and prepares it for deployment.

## What you practice

- Improving UI spacing and consistency
- Making layouts responsive
- Cleaning reusable components
- Adding accessible focus states
- Running production build commands
- Preparing React Router apps for Netlify and Vercel

## Run locally

```bash
npm install
npm run dev
```

## Check before deploy

```bash
npm run lint
npm run build
npm run preview
```

## Deploy settings

Use these settings on Netlify, Vercel, or another static host:

- Build command: `npm run build`
- Output folder: `dist`

This project includes:

- `public/_redirects` for Netlify React Router fallback
- `vercel.json` for Vercel React Router fallback
