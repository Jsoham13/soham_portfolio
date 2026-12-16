# Soham Suhas Joshi — Personal Portfolio

Single-page personal portfolio built with semantic HTML5, modern CSS3 custom properties, vanilla ES6+ JavaScript modules, and a Vercel serverless proxy (`/api/chat.js`) for **Ask Soham's AI** powered by Google Gemini.

## Tech Stack
- **Frontend:** Plain HTML5, CSS3 (light-first warm off-white & soft periwinkle tokens), Vanilla JavaScript ES6+ modules (`no build step`, `no CSS frameworks`)
- **AI Backend Proxy:** Vercel Node.js serverless function (`/api/chat.js`) calling the Gemini `generateContent` REST API
- **Fonts:** `Plus Jakarta Sans` via Google Fonts (`font-display: swap`)

## Folder Structure
```text
/
├── index.html
├── css/
│   ├── base.css          # Design tokens (light-first + optional dark), reset, typography
│   ├── layout.css        # Floating pill navbar, hero mesh blobs, responsive grids, footer
│   ├── components.css    # Pill buttons, cards, chips, project filters, timelines, form
│   └── chatbot.css       # "Ask Soham's AI" launcher, 20px white panel, mobile sheet
├── js/
│   ├── data.js           # Single source of truth for all portfolio content
│   ├── theme.js          # Light-first theme toggle with localStorage persistence
│   ├── animations.js     # Typing role line, scroll reveals, progress bar, card tilt
│   ├── chatbot.js        # Safe DOM markdown renderer, sessionStorage chat, /api/chat client
│   └── main.js           # Section renderer, project filters, form validation, mobile menu
├── assets/
│   ├── img/
│   │   └── og-card.png
│   ├── icons/
│   │   └── favicon.svg
│   └── Soham_Joshi_Resume.pdf
├── api/
│   └── chat.js           # Gemini serverless proxy with validation, rate limiting & CORS
├── .env.example
├── .gitignore
├── vercel.json
└── README.md
```

## Local Development

To run both the static portfolio and the `/api/chat` serverless function locally:

1. Install Vercel CLI globally (if not already installed):
   ```bash
   npm i -g vercel
   ```
2. Create a `.env` file from `.env.example` and add your Gemini API key:
   ```bash
   cp .env.example .env
   ```
   Set `GEMINI_API_KEY=your_actual_gemini_api_key` inside `.env`.
3. Start the local Vercel dev server:
   ```bash
   vercel dev
   ```
4. Open the local URL shown in the terminal (typically `http://localhost:3000`).

> Note: Opening `index.html` with a plain static server will render the full site, but `POST /api/chat` requires `vercel dev` (or a Vercel deployment) to execute `/api/chat.js`.

## How to Edit Portfolio Content (`js/data.js`)
All personal details, projects, skills, certifications, leadership roles, education, and chatbot prompt chips live in `js/data.js`:
- Edit `PORTFOLIO_DATA.profile` to update your name, tagline, contact links, photo path, or resume file path.
- Edit `PORTFOLIO_DATA.skills` to add or reorganize skill cards.
- Edit `PORTFOLIO_DATA.projects` to update stack tags, highlights, `githubUrl`, `liveUrl`, or `image`. Leaving `liveUrl` empty (`""`) automatically hides the **Live Demo** button.
- Edit `PORTFOLIO_DATA.certifications`, `PORTFOLIO_DATA.leadership`, and `PORTFOLIO_DATA.education` to keep credentials current.
- If you update factual profile data in `js/data.js`, also update `PROFILE_CONTEXT` inside `api/chat.js` so the AI assistant stays grounded in the same facts.

## Configuring the Gemini API Key & Model
- **Local:** Add `GEMINI_API_KEY` to `.env` (already ignored by `.gitignore`).
- **Vercel Production:**
  1. Open your project in the **Vercel Dashboard** → **Settings** → **Environment Variables**.
  2. Add `GEMINI_API_KEY` with your Google AI Studio API key.
  3. (Recommended) Add `ALLOWED_ORIGIN` set to your deployed domain (for example `https://sohamjoshi.vercel.app`) to restrict CORS in production.
  4. Redeploy so the updated environment variables take effect.
- **Changing the Gemini Model:** Update the `GEMINI_MODEL` constant at the top of `api/chat.js` (default: `"gemini-3.5-flash-lite"`).

## Deploying to Vercel
- **Option A (GitHub Integration):** Push this repository to GitHub, import it in [vercel.com/new](https://vercel.com/new), keep Framework Preset as **Other** (no build command needed), add `GEMINI_API_KEY` in Environment Variables, and deploy.
- **Option B (Vercel CLI):**
  ```bash
  vercel --prod
  ```

## Placeholders Checklist Before Going Live
- [ ] **Project Live URLs:** Fill in `liveUrl` for Prescripto, StreamSpace, and KonkanExplore in `js/data.js` (buttons appear automatically once set).
- [ ] **Project Screenshots:** Add project screenshot images under `assets/img/` and set each project's `image` field in `js/data.js`.
- [x] **Profile Photo:** Added `assets/img/profile.jpg` (Hero) and `assets/img/event-coordinator.webp` (Leadership) in `js/data.js`.
- [ ] **Official Resume PDF:** Replace the placeholder `assets/Soham_Joshi_Resume.pdf` with your final formatted resume PDF.
- [ ] **Optional Contact Form Endpoint:** Add your Formspree endpoint to `contact.formspreeEndpoint` in `js/data.js` if you want direct form submissions instead of the default `mailto:` flow.
- [ ] **Canonical / OG URLs & CORS Origin:** Update `siteUrl` in `js/data.js`, add `<link rel="canonical" ...>` / full OG image URL in `index.html` if desired, and set `ALLOWED_ORIGIN` in Vercel Environment Variables.
