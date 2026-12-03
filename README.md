# MZK Portfolio

Personal portfolio for Muhammad Zia Khalil. Next.js (App Router), TypeScript, Tailwind CSS v4, Framer Motion, Lucide icons. Frontend only.

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
```

## Production build
```bash
npm run build
npm start
```

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. On vercel.com choose **Add New > Project**, import the repo, keep the defaults, and deploy.
3. Optional: set `NEXT_PUBLIC_SITE_URL` (e.g. `https://yourname.vercel.app`) so the sitemap, robots and Open Graph URLs use your real domain.

## Where to edit things
| What | File |
|---|---|
| Bio, links, education, interests | `data/profile.ts` |
| Skills and their level (practical / academic / exploring) | `data/skills.ts` |
| Projects, details, screenshots, GitHub and demo links | `data/projects.ts` |
| Colors | CSS variables at the top of `app/globals.css` |

## Add your photo
Save a file as `public/images/portrait.jpg` (png, jpeg, webp also work). The placeholder in the hero is replaced automatically.

## Add your resume
Save your PDF as `public/resume/MZK-Resume.pdf`. A "Download resume" button appears in Contact. Without the file, no button is shown.

## Add project screenshots and details
Put images in `public/projects/`, then in `data/projects.ts`:
```ts
screenshots: [{ src: "/projects/library-1.png", alt: "Library system dashboard" }],
github: "https://github.com/m-zia-khalil/repo",
problem: "...", solution: "...", contribution: "...", challenges: "...", lessons: "...",
```
Fields left empty are hidden in the project dialog. Only mark a project `Completed` once that is true.

## Adding the chatbot later
`app/layout.tsx` has a marked spot after `{children}` where a chat component can be mounted without changing any section.
