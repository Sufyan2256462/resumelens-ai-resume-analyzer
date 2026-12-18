# ResumeLens — AI Resume Analyzer + Job Match

**Built by [Muhammad Sufyan](https://github.com/Sufyan2256462)** · CS student · MERN · Flutter · Firebase · AI integration
[GitHub](https://github.com/Sufyan2256462) · [LinkedIn](https://www.linkedin.com/in/m-sufyan-80750a2b0/) · [3D Portfolio](https://sufyan-3d-portfolio.vercel.app)

Paste your resume and a job description, and instantly see whether your resume would survive an ATS filter: an overall score, keyword match, matched & missing skills, section checks, and a concrete fix list.

> **Privacy first:** everything runs 100% in your browser. No sign-up, no API key, no uploads — your resume never leaves your tab.

## Features

- **ATS-style score (0–100)** with animated gauge and a transparent breakdown:
  - Keyword match — 40 pts (skills extracted from the job description)
  - Sections & contact — 25 pts (experience, education, skills, projects, email/links)
  - Impact language — 20 pts (action verbs + quantified achievements)
  - Length & readability — 15 pts (word count + Flesch readability)
- **231-skill dictionary** across web, mobile, AI/data, cloud/DevOps, tools and soft skills — with aliases (`JS` = JavaScript, `Node` = Node.js, `k8s` = Kubernetes, `postgres` = PostgreSQL…)
- **Matched vs. missing skills** shown as chips, so skill gaps are obvious at a glance
- **Section & quality checks** — contact info, LinkedIn/GitHub links, action verbs, metrics, length, readability
- **Prioritised fix list** — concrete suggestions, not generic advice
- **Resume input your way:** paste text, upload a `.txt`, or upload a `.pdf` (text extracted locally with pdf.js, with a graceful fallback for scanned PDFs)
- **One-click sample** resume + job description for instant demos/recordings (sample scores **82/100** with a 63% keyword match)
- **Copy or download** the full report as text
- Fully responsive, mobile-friendly, reduced-motion aware, dark theme matching my 3D portfolio

## Tech

- Vanilla **HTML / CSS / JavaScript** — no build step, no framework
- [pdf.js](https://mozilla.github.io/pdf.js/) (CDN) for in-browser PDF text extraction
- Google Fonts: Space Grotesk, Inter, JetBrains Mono
- The analysis engine (`analyzeResume` in `script.js`) is a pure, testable function

## Run locally

```bash
cd ai-resume-analyzer
python3 -m http.server 8000
# open http://localhost:8000
```

Opening `index.html` directly (`file://`) also works — the app fetches no local files. (PDF extraction needs internet for the pdf.js CDN; everything else works offline.)

## Deploy on Vercel (later, when approved)

This is a static site, so deployment is one step:

1. Push this folder to a GitHub repo (e.g. `ai-resume-analyzer`).
2. On [vercel.com](https://vercel.com) → **Add New Project** → import the repo.
3. Framework preset: **Other**. No build command, no output directory change.
4. Deploy — you get a live `*.vercel.app` URL. Every future push auto-redeploys.

## Roadmap

- [ ] **OpenAI integration** — optional AI-written bullet rewrites and tailored summaries. The engine is already structured for it: `analyzeResume()` returns structured results, so an API layer can enrich `suggestions` without touching the UI. (Needs a small serverless function on Vercel to keep the API key secret — never embed a key in client code.)
- [ ] Job-title detection + summary-line generator
- [ ] Multiple job descriptions compared side by side
- [ ] Export report as a styled PDF
- [ ] Urdu/English toggle for suggestions

## Draft LinkedIn post (NOT posted — for Sani's approval)

> 🚀 Day 1 of my Daily Build challenge: **ResumeLens — AI Resume Analyzer + Job Match**
>
> Ever wondered if your resume survives the ATS filter? I built a tool that tells you:
>
> ✅ ATS-style score out of 100 with a full breakdown
> ✅ Keyword match against the actual job description
> ✅ Matched vs. missing skills (231-skill dictionary)
> ✅ Section checks + a concrete "fix these first" list
> ✅ Paste, upload .txt, or drop a PDF — 100% private, runs in your browser
>
> Built with vanilla JavaScript + pdf.js. No sign-up, no uploads, your data never leaves your tab.
>
> 🔗 Live demo: [add Vercel link after deploy]
> 💻 Code: [add GitHub link after upload]
>
> What should I build tomorrow? 👇
>
> #BuildInPublic #WebDevelopment #JavaScript #AI #MERN #OpenToWork #100DaysOfCode

---

*Part of Muhammad Sufyan's daily-build series: build it → code on GitHub → live on Vercel → share on LinkedIn.*
