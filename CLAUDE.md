# CLAUDE.md

Guidance for Claude Code when working in this repository.

## What this repo is

Personal portfolio website for **Saubhagya Kashyap** ("Lunar Panda" / `sarcasticpanda`).

- **Repo:** `sarcasticpanda/sarcasticpanda.github.io`
- **Hosting:** GitHub Pages (user site — the `sarcasticpanda.github.io` repo name means it serves from the repo root at the user's root domain).
- **Custom domain:** `lunarpanda.me` (configured via `CNAME`). GitHub Pages serves HTTPS on this domain.
- **Current state:** Essentially empty — only `CNAME` and a one-line `README.md` exist. This is a **greenfield build**.

### Deployment constraint (important)
Because this is GitHub Pages, the site must ultimately be served as **static files from the repo**. Any framework used must produce a static build:
- Plain HTML/CSS/JS committed to root, **or**
- A static-site generator / SPA whose build output is committed (or published via a GitHub Actions workflow to Pages).
- No server-side runtime is available. No Next.js server, no API routes, no SSR at request time — only static export / SSG.

---

## The goal

Build a portfolio that combines:

1. **UI / visual design language of** `https://sawad.framer.website/` (the "how it looks").
2. **Content depth & information architecture of** `https://aayushbharti.in/` (the "what it says").

Both references were analyzed in detail below so the build can proceed without re-fetching them.

---

## Reference 1 — Sawad (the LOOK we are copying)

A dark, high-contrast, editorial developer portfolio built in Framer. Single-page, vertical scroll.

### Design tokens (measured from the live site)

**Colors**
- Background: `#151312` (warm near-black / charcoal-brown)
- Primary text: `#FFFFFF`
- Muted / secondary text: `#6A6B6E`, `#888888`, `#998F8F` (greys)
- Hairlines / dividers: `rgba(182,180,189,0.2)`
- **Primary accent: orange `#F46C38`** (buttons, highlights, one bento card, the duotone photo, the dashed decorative arc)
- **Secondary accent: lime-green `#C8F31D`** (used on one bento card only, for pop)
- Section "second-line" headings render in a very dark grey/outline against the background (see below).

**Typography**
- Display / headings: **Poppins** (700 weight, uppercase)
- Body / UI: **Inter** and **Satoshi** (400–600)
- Type scale is dramatic:
  - Hero H1: **110px / 700**, uppercase
  - Section H2: **90px / 700**, uppercase
  - Card titles (H3): 24–26px / 600
  - Stats numbers: 70px / 600
  - Body: 16–18px / 400, muted grey
  - Labels / meta (dates, "6min read", stat captions): 12–14px, uppercase, muted

**The signature heading treatment:** each section title is a **two-line uppercase display heading** where the **first line is white** and the **second line is a dark filled/outlined grey** that nearly blends into the background — e.g. `RECENT` (white) / `PROJECTS` (dark grey). Left-aligned. This is the single most recognizable element of the design — replicate it everywhere.

### Layout, section by section (top to bottom)

1. **Floating pill nav** — centered at top, dark rounded capsule with small icon links (home, work, etc.). Not a full-width bar.
2. **Hero** — asymmetric two-column:
   - *Left:* a **profile card** — portrait with an orange duotone treatment, name, one-line bio, row of social icons, a small floating circular orange badge, a **dashed orange decorative arc**, and a pill button ("Video Tutorial" on the template → will be a CTA for us).
   - *Right:* giant two-line display heading ("SOFTWARE ENGINEER"), a short intro paragraph, a **row of 3 stats** (`+12` Years of Experience, `+46` Projects Completed, `+20` Worldwide Clients), then **two colorful bento cards** side by side (one orange, one lime-green) each with a label and a circular arrow button.
3. **Recent Projects** — big two-line heading, then a **vertical list** of project rows: small thumbnail + title + one-line subtitle + arrow icon on the right. Rows separated by hairlines.
4. **Experience** — "12 YEARS OF EXPERIENCE" heading, then a **timeline list**: company name, 2-line description, date range (e.g. "Jan 2020 – Present"), arrow.
5. **Premium Tools** — heading, then a **2-column icon grid** of tools: icon tile + name + role label (Framer/Website Builder, Figma/Design Tool, etc.).
6. **Design Thoughts (blog)** — heading, then a list of articles: title, 2–3 line excerpt, date, "X min read", arrow.
7. **Contact** — "LET'S WORK TOGETHER" heading + a form (Name, Email, Budget select, Message textarea, full-width orange Submit button).
8. **Footer** — minimal, centered credit line.

### Interaction / motion feel
- Generous vertical whitespace between sections (dark negative space).
- Scroll-reveal animations (fade/slide up) — Framer default motion.
- Arrow buttons and cards have hover states.
- Overall vibe: **premium, editorial, confident, dark, motion-rich.**

---

## Reference 2 — Aayush Bharti (the CONTENT we are copying)

A results-oriented full-stack developer / freelancer portfolio (Next.js). Rich content and IA. We adopt its **information architecture, copy patterns, and content sections** — not its visual style.

### Navigation
`Home · Projects · Contact · Uses` (plus a richer footer, below). Branding line: *"Developer, Freelancer & Problem Solver."*

### Sections & content

1. **Hero** — a featured project spotlight, a punchy tagline (*"Code that feels designed. Engineering that actually ships."*), role line (*Full Stack Developer & Design Engineer*), and a **"Let's Connect"** CTA with a real email.
2. **Value proposition — 3 cards:**
   - *"Let's Build Together"* — clear communication, fast iterations.
   - *"What You Get"* — clean code, pixel-perfect UI, deployed solutions.
   - *"Flexible With Timezones"* — India-based, globally available.
3. **Uses / Stack** — favorite tools (Zed, Claude Code, Ghostty, Arc, Linear) with a link to a full **`/uses`** page.
4. **Case studies (projects)** — each with name, quarter/year, description, tech-stack icons, and a link to a full project page. Aayush's examples: Keythm (typing app), Nextdemy (learning platform + payments), VentureDen (pitch platform + AI), Finote (finance wallet app), StarForge (AI SaaS landing).
5. **Blog — "From the Desk"** — featured articles with thumbnails and read times (dev/engineering topics).
6. **Testimonials — 6 quotes** — client name, role, and **concrete outcome metrics** (e.g. "35% bounce-rate reduction", "PageSpeed 38 → 97", "Figma to production in 11 days"). Results-focused.
7. **Secondary CTA** — links to About ("Behind the Code"), Guestbook, Uses.
8. **Footer — three link columns:**
   - *General:* Home, About, Projects, Blog
   - *Specific:* Guestbook, Bucket List, Uses, Attribution
   - *More:* Contact, Links, RSS, Privacy, Terms
   - Plus copyright, Privacy/Terms/Sitemap.

### Copywriting patterns to emulate
- Conversational, first-person, confident.
- **Outcome-driven** (numbers, shipped results) rather than buzzwords.
- Client-centric testimonials.
- Technical credibility via detailed per-project breakdowns.

---

## How the two combine (the build brief)

Take **every content section from Aayush** and render it in **Sawad's visual language**:

| Content (Saubhagya's, IA from Aayush) | Rendered as (Sawad style) |
|---|---|
| Hero: role, tagline, CTA, stats | Asymmetric hero: profile card (left) + giant two-line display heading, intro, 3 stats, bento cards (right) |
| 3 value-prop cards | Colorful bento cards (orange / lime accents) |
| Skills / stack | Sawad "Premium Tools" 2-column icon grid (grouped by domain) |
| Projects (6, below) | Sawad "Recent Projects" thumbnail list rows → each links to a detail page |
| Experience (Seqtoo, Teachnook) | Sawad timeline list with date ranges |
| **Certifications (the "dump")** | **New section — dense grid/list of cert cards (issuer, title, date, verify link). See below.** |
| Blog / "From the Desk" — **INCLUDED** | Sawad "Design Thoughts" list → MDX post pages. **Ghostwritten** technical posts (e.g. *XGBoost vs LightGBM*, Rakshak write-up, RAG-broker build) — real, correct, in his voice. |
| Testimonials (none yet — skip for v1) | Sawad-style dark quote cards if/when he has them |
| Contact | Sawad "Let's Work Together" heading + form (mailto or Formspree — static) |
| Footer (3 columns) | Adopt Aayush's richer footer, styled dark/minimal |

Every section title uses the **two-line white + dark-grey uppercase display heading** treatment.

> **Positioning note:** Saubhagya is *not* a "Software Engineer" like the Sawad template. Hero role line should read as **Data Scientist · ML / GenAI Engineer · Automation** (his stated target roles: Data Science, ML, GenAI, Business/Data Analysis, Automation). Stats should be real — e.g. `6+` Projects Shipped, `2` Internships, `15+` Certifications, `500+` Users Served in production. Two resume variants exist (automation-flavored & data-science-flavored); the site blends both.

---

## Saubhagya's real content (source of truth for all copy)

Everything below is verified from his résumés, GitHub, and certificates. Use this — do **not** invent projects or metrics.

### Identity & contact
- **Name:** Saubhagya Kashyap · **Handle:** Lunar Panda / `sarcasticpanda`
- **Hometown:** Lucknow, Uttar Pradesh · **Currently based:** Vijayawada, AP (at university)
- **Email:** saubhagyakashyap44@gmail.com · **Phone:** +91 89572 75291
- **GitHub:** github.com/sarcasticpanda · **LinkedIn:** in/saubhagya-kashyap-sk15072004 · **Instagram:** _saubhagyak.07 · **Discord:** available
- **Tagline (his own voice):** *"Solving Problems You Didn't Know You Had 🤷‍♂️ | Syntax Error Whisperer 🧙‍♂️"* — good for a playful sub-line; pair with a serious role line.
- **Education:** SRM University AP — B.Tech Computer Science, **Big Data specialization**, **final (4th) year** (2023–2027), CGPA 8.5. Class 12 (ISC) 93%, Class 10 (ICSE) 90.8%. *(A "final-year Big Data student, already shipping production AI/ML" angle is strong hero copy.)*
- **Target roles:** Data Science · Machine Learning · GenAI · Business Development / Data Analysis · Automation.

### Experience (→ timeline section)
1. **Software Intern (PHP Developer) — Seqtoo Softwares** (Remote) · *Jul – Dec 2025*
   - **Thajaa — E-Commerce Backend:** rebuilt entire backend infra (RESTful APIs, order lifecycle & tracking, RBAC, inventory, cart, payment gateway) on PHP/MySQL — **500+ concurrent users** in production, real-time order notifications.
   - **EduHub — Government School Platform:** led end-to-end multi-tenant SaaS for 20+ Telangana govt schools (RBAC dashboards, CMS, notice board, admissions, timetable) — **deployed to 50+ schools, 500+ concurrent users, sub-100ms** via MySQL query optimization.
2. **Front-End Intern — Teachnook** (Remote) · *Jun – Jul 2025*
   - **Skill-Sharing Platform:** built profiles, skill listings, rule-based mentor matching, calendar booking with real-time search & filtering; frontend in HTML/CSS/JS; enforced **WCAG 2.1** accessibility, full mobile parity.

### Projects (→ "Recent Projects" rows + detail pages)
1. **Rakshak — Real-Time Crowd Monitoring & Stampede Prevention** · *Dec 2025 – Jan 2026*
   Detects 200–500+ people/frame (YOLOv8 + OpenCV, CLAHE, heatmap density); multi-cam tracking (ByteTrack/BoT-SORT); risk engine scores 7+ metrics → NORMAL/WARNING/CRITICAL over WebSocket; 30-min risk forecasting (z-score anomaly detection).
   *Tech: Python, YOLOv8, BoT-SORT, OpenCV, FastAPI, MongoDB, WebSocket, JS.* **[Pinned]**
2. **AgileAI — AI-Augmented Agile Project Management** · *Mar – Apr 2026*
   ML-driven MERN platform; predicts sprint-failure risk, auto-estimates effort, flags burnout via 3 XGBoost models on a FastAPI microservice. **Sprint Risk: Recall 0.94 / F1 0.92 / Acc 95.2%; Effort: MAE 0.8 / R² 0.89; Burnout: Recall 0.96 / F1 0.93 / Acc 97.1%** (SMOTE + Optuna HPO).
   *Tech: Python, XGBoost, FastAPI, Scikit-learn, Optuna, React, Node.js, MongoDB, Socket.io, Docker.* **[Pinned]**
3. **Real Estate Automation — RAG-Powered AI Broker** · *Feb – Mar 2026*
   End-to-end buyer pipeline: BeautifulSoup scraper → chunking → embeddings → FAISS RAG (top-k, zero-hallucination); Streamlit conversational UI with Hinglish; NLP intent detection auto-triggers Google Calendar (site visits) + Gmail (dual confirmations) — query to booked visit, zero manual steps.
   *Tech: Python, Claude API / Groq, LangChain, FAISS, Sentence Transformers, BeautifulSoup, Streamlit, Google Calendar API, Gmail API.*
4. **Demand Intelligence & Inventory Optimization** · *Sep – Oct 2025*
   Probabilistic multi-store quick-commerce forecasting; LightGBM + Optuna, strict time-series CV; **89.4% accuracy**; confidence intervals + reorder logic with safety stock across SKU segments.
   *Tech: Python, Pandas, LightGBM, Optuna, Scikit-learn, Power BI, Matplotlib/Seaborn.* **[Pinned: Store-Item-Demand-Forecasting]**
5. **Multi-Tenant WhatsApp Agent** · SaaS
   Cloud-native platform: many companies run isolated AI WhatsApp support/sales bots from one deployment (per-tenant personas, catalogs, RAG). LangGraph 4-node agent (acknowledge → retrieve → reason → dispatch), multimodal (PDF catalog ingestion, image vision), admin dashboard, HMAC webhook security, human handover.
   *Tech: FastAPI, LangGraph, Groq Llama 3.3 70B, Gemini 2.0 Flash, ChromaDB, MongoDB Atlas/GridFS, React+Vite+Tailwind, Meta WhatsApp Cloud API; Railway + Vercel.*
6. **InvoiceFlow — AI Email Automation** · (`Invoice_automation`)
   Gmail automation: reads → categorizes → RAG-grounded reply drafting → self-correcting AI proofreader (≤3 retries) → auto-send guard flags sensitive mail for human review; sentiment/urgency detection; threaded inbox dashboard, analytics, review queue; Google OAuth multi-user.
   *Tech: LangGraph 1.1, Gemini 2.0 Flash (OpenRouter/Groq fallback), ChromaDB + HF embeddings, FastAPI, React 19 + TypeScript + Tailwind 4, Gmail API, Google OAuth 2.0.*

> Other GitHub repos: **edu_hub** (PHP) is the EduHub project above. Repo `Multi_Tenant_Whatsapp_Agent`. Confirm which 4–6 to feature; the four **[Pinned]** are his current highlights.

### Skills (→ "Premium Tools"–style grid, grouped)
- **Languages:** Python, Java, JavaScript, TypeScript, PHP, C++, SQL
- **Data / Analytics:** Pandas, NumPy, EDA, Statistical Analysis, SQL, Power BI, Matplotlib, Seaborn, Jupyter
- **Machine Learning:** Scikit-learn, XGBoost, LightGBM, Feature Engineering, Time-Series Forecasting, RMSE/MAE/MAPE
- **GenAI & LLMs:** Claude API, OpenAI API, Azure OpenAI, LangChain, LangGraph, RAG, FAISS, ChromaDB, Vector Search, Embeddings, Prompt Engineering, CrewAI, Groq, Ollama, Hugging Face
- **Computer Vision:** YOLOv8, OpenCV, Object Detection, ByteTrack, BoT-SORT
- **Backend / DB:** FastAPI, REST APIs, Auth, Data Pipelines, MySQL, PostgreSQL, MongoDB, Snowflake
- **Automation / Tools:** Airflow, n8n, GitHub Actions, Google Calendar API, Gmail API, Streamlit
- **DevOps:** Docker, Git, GitHub, Linux/Shell

### Certifications (→ dedicated "CERTIFICATIONS" dump section)
Render as a dense card grid (issuer logo/name · title · date · verify link where available). He explicitly wants this section.
- **Oracle** — OCI 2025 Data Science Professional; OCI 2025 Generative AI Professional; Java SE 17 Developer
- **IBM SkillsBuild** — *Web Development Fundamentals* (Credly badge, verifiable) + modules: Intro to HTML & CSS, Web Development Basics, Developing Sites for the Web, Bringing Websites to Life with JavaScript, Website Testing & Deployment, Develop an Interactive Task List Web Page, Your Future in Web Development
- **Edunet Foundation × IBM SkillsBuild × SRM AP** — Full Stack Web Development (6-week internship, Jun–Aug 2025)
- **Forage job simulations** — Deloitte *Data Analytics*; TATA *Data Visualisation: Empowering Business with Effective Insights*; TATA *GenAI-Powered Data Analytics*; Power BI (Tata)
- **DataCamp** — Data Engineer; Python for Data Science
- **Seqto Software** — PHP Developer Internship (completion)
- (Hackathon participation certs: ByteVerse 7.0 @ NIT Patna, Aditya Birla Engenuity 2025 — could live here or under Hackathons)

### Hackathons (→ small strip / part of certs or its own line)
TechXcelerate · TesserX (NIT Patna) · Hack With Gujarat · **CodeStrom AI — Best UI Award** · Byteverse · **PixelPalette — Runner-Up**

### Assets still needed from Saubhagya
- A **portrait photo** (for the orange-duotone profile card).
- **Project thumbnails / screenshots** (for the project rows + detail pages).
- Confirmation of the **final 4–6 featured projects** and the 3 hero stats.
- Optional: real **testimonials** (currently none), and whether to include a **blog** now or later.

---

## Tech stack (DECIDED)

Constraint: must produce a **static** build for GitHub Pages.

- **Framework:** **Next.js (App Router) with `output: 'export'`** — static HTML/CSS/JS, no server runtime. Deployed to Pages via a **GitHub Actions** workflow.
- **Styling:** **Tailwind CSS** with custom design tokens matching the Sawad palette/type scale.
- **Animation:** **Framer Motion** for scroll-reveal + hover motion.
- **Fonts:** **Poppins** (display) + **Inter** (body); Satoshi optional (self-host).
- **Blog:** **MDX** posts (`contentlayer` or Next MDX). Ghostwritten technical articles.
- **Contact form:** static-friendly — `mailto:` or Formspree/Web3Forms (no backend).
- **Images:** `next/image` with `unoptimized: true` (required for static export).
- **Future chatbot:** client calls an external serverless endpoint (Cloudflare Worker / Vercel fn) — the Pages site stays static.

**Decisions locked with owner:** Next.js static export · all **6** projects featured · blog **included** (ghostwritten) · certifications **dump** section included · testimonials skipped for v1.

### Commands
- Dev: `npm run dev` · Build: `npm run build` (emits static `out/`) · Deploy: GitHub Actions on push to `main`.

### Project structure (built)
- `app/` — routes: `/` (home), `/blog`, `/blog/[slug]`, `/projects/[slug]`, plus `icon.svg`, `sitemap.ts`, `robots.ts`.
- `components/` — sections (Hero, ValueProps, Projects, Experience, Skills, Certifications, BlogTeaser, Contact, Footer) + primitives (Nav, SectionHeading, Reveal, ArrowButton, Section, ProfileCard, ProjectThumb, icons) + `posts/` (blog article bodies as TSX).
- `lib/content.ts` — **all site content** (source of truth). `lib/posts.ts` — blog metadata.
- `public/CNAME` + `public/.nojekyll` — copied into every build to keep the custom domain + serve `_next/`.

### Placeholders to replace with real assets
- Portrait: add `public/portrait.jpg`, set `USE_PHOTO = true` in `components/ProfileCard.tsx`.
- Project thumbnails: styled gradient tiles in `components/ProjectThumb.tsx` — swap for `<img>` screenshots.

### One-time deploy setup (owner action)
Repo **Settings → Pages → Source → "GitHub Actions"**. Then push to `main`; the workflow builds and publishes `out/`.

---

## Working agreements

- The user wants an **analyze → plan → build** flow. This file is the analysis output; the **plan is done next, with the user**, before any scaffolding.
- Keep the `CNAME` file (`lunarpanda.me`) intact in the repo root at all times — deleting it breaks the custom domain.
- When a build stack is chosen, document the dev/build/deploy commands here.

## Owner
- **Name:** Saubhagya Kashyap · **Handle:** Lunar Panda / `sarcasticpanda` · **Domain:** `lunarpanda.me`
- **Email:** saubhagyakashyap44@gmail.com · **Location:** Vijayawada, India
- **Links:** github.com/sarcasticpanda · in/saubhagya-kashyap-sk15072004 · IG _saubhagyak.07
- **Positioning:** Data Science / ML / GenAI / Automation (see "Saubhagya's real content" above for the full, verified content source-of-truth).
