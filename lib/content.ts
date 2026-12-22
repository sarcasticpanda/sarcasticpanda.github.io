// ---------------------------------------------------------------------------
// Single source of truth for all site content.
// Verified from Saubhagya's résumés, GitHub, repos and certificates.
// Do not invent projects or metrics — edit here to change site copy.
// ---------------------------------------------------------------------------

export const profile = {
  name: 'Saubhagya Kashyap',
  handle: 'Lunar Panda',
  username: 'sarcasticpanda',
  // Hero display heading rendered as two lines (Sawad treatment)
  heroLine1: 'DATA',
  heroLine2: 'SCIENTIST',
  roleLine: 'ML · Agentic AI · Automation Engineer',
  playfulTagline: 'Solving problems you didn’t know you had. Syntax-error whisperer.',
  intro:
    'Final-year Big Data student at SRM University AP, already shipping production AI/ML — real-time computer vision, forecasting models, and GenAI agents that run end-to-end with zero manual steps.',
  bioShort: 'A data & AI engineer who turns messy problems into deployed systems.',
  hometown: 'Lucknow, Uttar Pradesh',
  location: 'Vijayawada, India',
  email: 'saubhagyakashyap44@gmail.com',
  phone: '+91 89572 75291',
  education: {
    school: 'SRM University AP',
    degree: 'B.Tech Computer Science — Big Data',
    period: '2023 – 2027',
    detail: 'Final year · CGPA 8.5',
  },
} as const;

export const socials = [
  { label: 'GitHub', handle: '@sarcasticpanda', href: 'https://github.com/sarcasticpanda', icon: 'github' },
  { label: 'LinkedIn', handle: 'saubhagya-kashyap', href: 'https://www.linkedin.com/in/saubhagya-kashyap-sk15072004', icon: 'linkedin' },
  { label: 'Instagram', handle: '@_saubhagyak.07', href: 'https://instagram.com/_saubhagyak.07', icon: 'instagram' },
  { label: 'Email', handle: 'saubhagyakashyap44@gmail.com', href: 'mailto:saubhagyakashyap44@gmail.com', icon: 'mail' },
] as const;

export const stats = [
  { value: '15+', label: 'Projects Shipped' },
  { value: '8+', label: 'Hackathons' },
  { value: '3', label: 'Internships' },
] as const;

// Hero bento cards (the two colourful Sawad cards)
export const heroBento = [
  { label: 'Machine Learning, Forecasting & Computer Vision', accent: 'orange' as const },
  { label: 'Agentic AI · RAG · LangGraph · Automation', accent: 'lime' as const },
];

// "What you get" value props (Aayush IA → Sawad bento cards)
export const valueProps = [
  {
    title: 'Let’s Build Together',
    body: 'Clear communication, fast iterations, and a bias for shipping. You always know where the project stands.',
    accent: 'plain' as const,
  },
  {
    title: 'What You Get',
    body: 'Clean, documented code, models with real metrics, and deployed solutions — not notebooks that die on my laptop.',
    accent: 'orange' as const,
  },
  {
    title: 'End-to-End Ownership',
    body: 'From data scraping and model training to APIs, dashboards, and automation pipelines that run themselves.',
    accent: 'lime' as const,
  },
];

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  period: string;
  domain: string;
  summary: string;
  highlights: string[];
  metrics?: { label: string; value: string }[];
  tech: string[];
  github?: string;
  live?: string;
  accent: 'orange' | 'lime' | 'plain';
  featured: boolean;
  // Real screenshots pulled from each repo's README (in /public/projects/*)
  cover?: string;
  gallery?: { src: string; caption: string }[];
  coverLayout?: 'single' | 'stack';
  /** object-position for the cover screenshot (default 'top'). */
  coverFocus?: 'top' | 'center' | 'bottom';
  /** Render the cover full-bleed (a photo) instead of inside a browser frame. */
  coverBleed?: boolean;
};

export const projects: Project[] = [
  {
    slug: 'rakshak',
    title: 'Rakshak',
    subtitle: 'Real-time crowd monitoring & stampede prevention',
    period: 'Dec 2025 – Jan 2026',
    domain: 'Computer Vision',
    summary:
      'A real-time crowd-safety system that detects dangerous density build-up and forecasts stampede risk before it happens.',
    highlights: [
      'Detects 200–500+ individuals per frame with YOLOv8 + OpenCV, using CLAHE normalization and heatmap-based density estimation.',
      'Multi-camera tracking via ByteTrack / BoT-SORT; a risk engine scores 7+ metrics (density, compression, velocity variance, direction entropy) to emit NORMAL / WARNING / CRITICAL states over real-time WebSocket alerts.',
      '30-minute risk forecasting from temporal-spatial patterns, historical baselines, and z-score anomaly detection — validated for large public events.',
    ],
    metrics: [
      { label: 'People / frame', value: '200–500+' },
      { label: 'Risk metrics', value: '7+' },
      { label: 'Forecast window', value: '30 min' },
    ],
    tech: ['Python', 'YOLOv8', 'BoT-SORT', 'OpenCV', 'FastAPI', 'MongoDB', 'WebSocket', 'JavaScript'],
    github: 'https://github.com/sarcasticpanda/-Rakshak',
    accent: 'orange',
    featured: true,
    cover: '/projects/rakshak/live-dashboard.png',
    gallery: [
      { src: '/projects/rakshak/dashboard.png', caption: 'Multi-camera live monitoring with density heatmaps and per-frame stampede-risk scoring.' },
      { src: '/projects/rakshak/analytics-realtime.png', caption: 'Real-time analytics — crowd count, flow and compression metrics streamed over WebSocket.' },
      { src: '/projects/rakshak/analytics-peak.png', caption: 'Peak-hour analytics aggregated across grouped camera zones.' },
      { src: '/projects/rakshak/forecast.png', caption: '30-minute forward risk forecast from temporal-spatial trend analysis.' },
    ],
  },
  {
    slug: 'agile-ai',
    title: 'AgileAI',
    subtitle: 'AI-augmented agile project management',
    period: 'Mar – Apr 2026',
    domain: 'Machine Learning',
    summary:
      'An ML-driven MERN platform that predicts sprint-failure risk, auto-estimates task effort, and flags developer burnout before it crosses critical thresholds.',
    highlights: [
      'Three XGBoost models served via a FastAPI microservice, trained on IEEE TSE benchmark datasets with SMOTE + Optuna hyperparameter optimization.',
      'Replaces manual sprint planning with data-driven forecasts surfaced live in the dashboard.',
    ],
    metrics: [
      { label: 'Sprint Risk', value: 'F1 0.92 · 95.2%' },
      { label: 'Effort Est.', value: 'MAE 0.8 · R² 0.89' },
      { label: 'Burnout', value: 'F1 0.93 · 97.1%' },
    ],
    tech: ['Python', 'XGBoost', 'FastAPI', 'Scikit-learn', 'Optuna', 'React', 'Node.js', 'MongoDB', 'Socket.io', 'Docker'],
    github: 'https://github.com/sarcasticpanda/Agile_Ai',
    accent: 'lime',
    featured: true,
    cover: '/projects/agile-ai/analytics.png',
    gallery: [
      { src: '/projects/agile-ai/kanban.png', caption: 'Real-time Kanban & sprint board with WebSocket synchronization across the team.' },
      { src: '/projects/agile-ai/adminpool.png', caption: 'Admin free-pool management with role-based access control (Admin / PM / Developer).' },
      { src: '/projects/agile-ai/login.png', caption: 'Authentication and role-scoped entry into the workspace.' },
    ],
  },
  {
    slug: 'real-estate-rag',
    title: 'Riya — AI Property Broker',
    subtitle: 'Multi-channel RAG assistant that books site visits end-to-end',
    period: 'Feb – Mar 2026',
    domain: 'GenAI · Automation',
    summary:
      'A full-stack, multi-channel AI property assistant that guides buyers from first interest to a confirmed site visit over WhatsApp, Telegram, or web (Live Demo: https://144-24-156-187.sslip.io) — while keeping the broker in the loop.',
    highlights: [
      'Conversational RAG (pgvector + hybrid re-ranking) over Lucknow inventory — understands budget, area, BHK, property type, landmarks, distances, and amenities from plain language.',
      'Rich property cards with photo carousels, maps and distance badges; a favourites system, and a full negotiation + reschedule loop.',
      'Two-way broker confirmation over WhatsApp and email with auto-calendar booking, plus a complete CRM driven entirely through WhatsApp commands and morning-of / hour-before visit reminders.',
    ],
    metrics: [
      { label: 'Channels', value: 'WhatsApp · Web · TG' },
      { label: 'Retrieval', value: 'pgvector RAG' },
      { label: 'Deploy', value: 'Oracle Cloud VM' },
    ],
    tech: ['Python', 'Claude API', 'Groq', 'LangChain', 'pgvector', 'PostgreSQL', 'WhatsApp Cloud API', 'Telegram', 'Google Calendar API', 'Gmail API'],
    github: 'https://github.com/sarcasticpanda/real-estate-ai-agent',
    live: 'https://144-24-156-187.sslip.io',
    accent: 'orange',
    featured: true,
    cover: '/projects/realestate/landing.jpeg',
    gallery: [
      { src: '/projects/realestate/landing.jpeg', caption: 'Web landing — Riya greets buyers across WhatsApp, Telegram and the web app.' },
      { src: '/projects/realestate/chat.jpeg', caption: 'Conversational property search with natural-language budget, BHK and location filters.' },
      { src: '/projects/realestate/browse.jpeg', caption: 'Rich property cards with photo carousels, maps and distance badges.' },
      { src: '/projects/realestate/dashboard.jpeg', caption: 'Broker dashboard — a CRM that also runs entirely from WhatsApp commands.' },
      { src: '/projects/realestate/analytics.jpeg', caption: 'Pipeline analytics tracking discovery → booking across every channel.' },
      { src: '/projects/realestate/chat-discover.png', caption: 'Cross-channel WhatsApp discovery flow with broker hand-off.' },
    ],
  },
  {
    slug: 'demand-intelligence',
    title: 'InvenIQ',
    subtitle: 'Demand forecasting & inventory intelligence for quick-commerce',
    period: 'Sep – Oct 2025',
    domain: 'Machine Learning',
    summary:
      'An end-to-end demand-forecasting and inventory system for Blinkit-style Indian dark stores — LightGBM forecasting wired into a multi-agent LangGraph pipeline and a real-time dashboard.',
    highlights: [
      'Trained on 5 years of Indian FMCG daily sales (913K rows) with 70+ engineered features — lag periods, rolling windows, EWM — and festival-aware post-processing for Diwali, IPL, Navratri and more.',
      'Serves 10 dark stores and 50 SKUs with category-aware stocking windows (dairy 3-day, snacks 14-day, staples 30-day), safety-stock and EOQ optimization, and auto-resolving reorder alerts.',
      'A three-agent LangGraph pipeline (Demand → Inventory → Logistics) explains every recommendation in plain language and drafts purchase orders for manager approval.',
    ],
    metrics: [
      { label: 'R² (variance)', value: '0.88' },
      { label: 'Stockout Acc.', value: '91.4%' },
      { label: 'Cost cut', value: '22%' },
    ],
    tech: ['Python', 'LightGBM', 'Optuna', 'Pandas', 'Scikit-learn', 'LangGraph', 'Next.js', 'Groq', 'Gemini'],
    github: 'https://github.com/sarcasticpanda/Store-Item-Demand-Forecasting-main',
    accent: 'lime',
    featured: true,
    cover: '/projects/demand/iq-hero.png',
    gallery: [
      { src: '/projects/demand/iq-hero.png', caption: 'InvenIQ landing — demand intelligence for quick-commerce, forecasting every SKU across the dark-store network.' },
      { src: '/projects/demand/iq-features.png', caption: 'Platform overview — LightGBM forecasting wired into a multi-agent LangGraph pipeline.' },
      { src: '/projects/demand/iq-metrics.png', caption: 'Model scorecard — 88.3% R², MAE 3.41, RMSE 4.76 across 10 dark stores and 50 SKUs.' },
      { src: '/projects/demand/actual-pred.png', caption: 'Actual vs. predicted demand — LightGBM tracking daily sales with confidence bands.' },
      { src: '/projects/demand/features.png', caption: 'Top engineered features driving the forecast (lags, rolling windows, calendar signals).' },
      { src: '/projects/demand/residuals.png', caption: 'Residual distribution — errors centred near zero, no systematic bias.' },
      { src: '/projects/demand/confusion.png', caption: 'Stockout-risk classifier confusion matrix — 91.4% accuracy.' },
    ],
  },
  {
    slug: 'whatsapp-agent',
    title: 'Multi-Tenant WhatsApp Agent',
    subtitle: 'Cloud-native AI support & sales bots as a service',
    period: '2026',
    domain: 'GenAI · SaaS',
    summary:
      'A SaaS platform where many companies run isolated AI-powered WhatsApp support and sales bots from a single deployment (Live Demo: https://multi-tenant-whatsapp-agent.vercel.app) — each with its own persona, catalog, and knowledge base.',
    highlights: [
      'LangGraph agent with a 4-node pipeline (acknowledge → retrieve context → LLM reasoning → dispatch) and per-tenant RAG indices.',
      'Multimodal: PDF catalog ingestion with image extraction, inbound image vision analysis, and document sending.',
      'Admin dashboard for tenant management, live chat monitoring, and human handover; HMAC (X-Hub-Signature-256) webhook security with idempotency.',
    ],
    tech: ['FastAPI', 'LangGraph', 'Groq Llama 3.3 70B', 'Gemini 2.0 Flash', 'ChromaDB', 'MongoDB Atlas', 'React', 'Vite', 'Tailwind', 'WhatsApp Cloud API'],
    github: 'https://github.com/sarcasticpanda/Multi_Tenant_Whatsapp_Agent',
    live: 'https://multi-tenant-whatsapp-agent.vercel.app',
    accent: 'plain',
    featured: true,
    cover: '/projects/whatsapp/conversation.png',
    gallery: [
      { src: '/projects/whatsapp/conversation.png', caption: 'Live WhatsApp conversation handled by the per-tenant LangGraph agent.' },
      { src: '/projects/whatsapp/catalog.png', caption: 'Admin catalog & knowledge-base management, scoped per tenant.' },
      { src: '/projects/whatsapp/tenants.png', caption: 'Tenant control panel — many isolated bots from a single deployment.' },
      { src: '/projects/whatsapp/login.png', caption: 'Admin authentication into the orchestrator dashboard.' },
    ],
  },
  {
    slug: 'invoiceflow',
    title: 'InvoiceFlow',
    subtitle: 'Self-correcting AI email automation for Gmail',
    period: '2026',
    domain: 'GenAI · Automation',
    summary:
      'An AI email automation system that reads inbound Gmail, categorizes it, drafts grounded replies, proofreads itself, and either sends automatically or queues sensitive mail for human review.',
    highlights: [
      'RAG-powered replies grounded in uploaded business documents via ChromaDB; a self-correcting writer loops through an AI proofreader up to 3 times.',
      'Smart auto-send guard flags sensitive keywords for human approval; sentiment analysis detects urgency and tone.',
      'Threaded inbox dashboard with analytics, a review queue, and policy chat; multi-user Google OAuth.',
    ],
    tech: ['LangGraph', 'Gemini 2.0 Flash', 'ChromaDB', 'HuggingFace Embeddings', 'FastAPI', 'React 19', 'TypeScript', 'Tailwind', 'Gmail API', 'Google OAuth'],
    github: 'https://github.com/sarcasticpanda/Invoice_automation',
    accent: 'plain',
    featured: true,
    cover: '/projects/invoiceflow/landing.png',
    gallery: [
      { src: '/projects/invoiceflow/dashboard.png', caption: 'Automation dashboard tracking auto-send rate and sentiment trends.' },
      { src: '/projects/invoiceflow/dashboard-dark.png', caption: 'Command center in dark mode — live pipeline status at a glance.' },
      { src: '/projects/invoiceflow/inbox.png', caption: 'Threaded inbox with conversation grouping and category tags.' },
      { src: '/projects/invoiceflow/review.png', caption: 'Human review queue — sensitive mail held for approval before sending.' },
      { src: '/projects/invoiceflow/analytics.png', caption: 'Analytics on automation coverage, categories and response tone.' },
      { src: '/projects/invoiceflow/policy.png', caption: 'Policy chat — interactive Q&A grounded in uploaded business documents.' },
    ],
  },
];

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  points: { title: string; body: string; metric?: string }[];
};

export const experience: Experience[] = [
  {
    company: 'Seqtoo Softwares',
    role: 'Software Intern',
    period: 'Jul – Dec 2025',
    location: 'Remote',
    points: [
      {
        title: 'Thajaa — AI Integration / Backend',
        body: 'Rebuilt an entire grocery-platform backend from scratch: RESTful APIs, order lifecycle & tracking, RBAC, inventory, cart logic, and payment gateway on PHP/MySQL. Integrated an AI-powered customer-support chatbot using Python, FastAPI, and an LLM API: conversational product enquiries, order-status assistance, and automated responses to common customer queries on the live platform.',
        metric: '500+ concurrent users tested',
      },
      {
        title: 'EduHub — Government School Platform',
        body: 'Led end-to-end development of a production multi-tenant SaaS for Telangana government schools: RBAC dashboards, CMS, digital notice board, admissions, and timetables.',
        metric: 'Deployed to 5+ schools · sub-100ms',
      },
    ],
  },
  {
    // TODO(Saubhagya): confirm company, role, dates, stack and any metric for EduBot
    // before this goes live — current copy is deliberately neutral, no invented numbers.
    company: 'EduBot',
    role: 'AI Engineer Intern',
    period: '2025',
    location: 'Remote',
    points: [
      {
        title: 'EduBot — AI Learning Assistant',
        body: 'Built a conversational AI learning assistant that answers student questions from course material, using retrieval-augmented generation over an LLM with a chat interface.',
      },
    ],
  },
  {
    company: 'Teachnook',
    role: 'Web Development Intern',
    period: 'Jun – Jul 2024',
    location: 'Remote',
    points: [
      {
        title: 'EduConnect — Peer Mentorship Platform',
        body: 'Learners had no structured way to discover mentors or schedule peer sessions. Built end-to-end: user profiles, skill listings, rule-based mentor matching, and calendar booking system with real-time search, dynamic filtering, and 5+ integrated frontend modules across auth, discovery, and scheduling flows.',
      },
    ],
  },
];

export const skillGroups = [
  { label: 'Languages', role: 'Programming', items: ['Python', 'Java', 'JavaScript', 'TypeScript', 'PHP', 'C++', 'SQL'] },
  { label: 'Data & Analytics', role: 'Analysis', items: ['Pandas', 'NumPy', 'EDA', 'Power BI', 'Matplotlib', 'Seaborn', 'Jupyter'] },
  { label: 'Machine Learning', role: 'Modelling', items: ['Scikit-learn', 'XGBoost', 'LightGBM', 'Feature Engineering', 'Time-Series'] },
  { label: 'GenAI & LLMs', role: 'Agents & RAG', items: ['Claude API', 'OpenAI', 'LangChain', 'LangGraph', 'RAG', 'FAISS', 'ChromaDB', 'CrewAI', 'Groq'] },
  { label: 'Computer Vision', role: 'Perception', items: ['YOLOv8', 'OpenCV', 'ByteTrack', 'BoT-SORT'] },
  { label: 'Backend & DB', role: 'Services', items: ['FastAPI', 'REST', 'MySQL', 'PostgreSQL', 'MongoDB', 'Snowflake'] },
  { label: 'Automation', role: 'Pipelines', items: ['Airflow', 'n8n', 'GitHub Actions', 'Google APIs', 'Streamlit'] },
  { label: 'DevOps', role: 'Ship', items: ['Docker', 'Git', 'GitHub', 'Linux / Shell'] },
];

export type Cert = {
  title: string;
  issuer: string;
  year?: string;
  /** External verification link (e.g. a Credly badge). */
  href?: string;
  /** Local certificate image in /public/certs — opens a "view certificate" link. */
  file?: string;
};

export const certGroups: { org: string; tag: string; items: Cert[] }[] = [
  {
    org: 'Oracle',
    tag: 'Cloud & Language',
    items: [
      { title: 'OCI 2025 Data Science Professional', issuer: 'Oracle', year: '2025', file: '/certs/oracle-oci-data-science-professional.jpg' },
      { title: 'OCI 2025 Generative AI Professional', issuer: 'Oracle', year: '2025', file: '/certs/oracle-oci-generative-ai-professional.jpg' },
      { title: 'Java SE 17 Developer', issuer: 'Oracle', year: '2026', file: '/certs/oracle-java-se-17-developer.jpg' },
    ],
  },
  {
    org: 'VOIS · Vodafone Idea Foundation',
    tag: 'AI / ML Program',
    items: [
      { title: 'Introduction to Machine Learning', issuer: 'VOIS × Connecting Dreams', year: '2025' },
      { title: 'Performance Evaluation in Machine Learning', issuer: 'VOIS', year: '2025' },
      { title: 'Exploratory Data Analysis for ML', issuer: 'VOIS', year: '2025' },
      { title: 'Machine Learning Models', issuer: 'VOIS', year: '2025' },
      { title: 'Neural Networks with Python', issuer: 'VOIS', year: '2025', file: '/certs/vois-neural-networks-python.jpg' },
      { title: 'Building Neural Networks with Keras', issuer: 'VOIS', year: '2025', file: '/certs/vois-neural-networks-keras.jpg' },
      { title: 'Introduction to Computer Vision', issuer: 'VOIS', year: '2025', file: '/certs/vois-computer-vision.jpg' },
      { title: 'Sentiment Analysis with ML & NLP', issuer: 'VOIS', year: '2025', file: '/certs/vois-sentiment-analysis.jpg' },
      { title: 'Machine Learning for Text Mining', issuer: 'VOIS', year: '2025', file: '/certs/vois-text-mining.jpg' },
      { title: 'ML in Biomedical Signal Processing', issuer: 'VOIS', year: '2025', file: '/certs/vois-biomedical-signal.jpg' },
      { title: 'Data Collection using Sensor', issuer: 'VOIS', year: '2025', file: '/certs/vois-data-collection-sensor.jpg' },
      { title: 'Artificial Intelligence in Practice', issuer: 'VOIS', year: '2025', file: '/certs/vois-ai-in-practice.jpg' },
      { title: 'AI Design Challenges', issuer: 'VOIS', year: '2025', file: '/certs/vois-ai-design-challenges.jpg' },
    ],
  },
  {
    org: 'IBM SkillsBuild',
    tag: 'Web Development',
    items: [
      { title: 'Web Development Fundamentals', issuer: 'IBM · Credly', year: '2025', href: 'https://www.credly.com/badges/9d75a334-393c-4e7b-b38d-5dbd12239e34', file: '/certs/ibm-web-dev-fundamentals.jpg' },
      { title: 'Introduction to HTML & CSS', issuer: 'IBM', file: '/certs/ibm-html-css.jpg' },
      { title: 'Bringing Websites to Life with JavaScript', issuer: 'IBM', file: '/certs/ibm-javascript.jpg' },
      { title: 'Developing Sites for the Web', issuer: 'IBM', file: '/certs/ibm-developing-sites.jpg' },
      { title: 'Website Testing & Deployment', issuer: 'IBM', file: '/certs/ibm-testing-deployment.jpg' },
      { title: 'Your Future in Web Development', issuer: 'IBM', file: '/certs/ibm-future-web-dev.jpg' },
    ],
  },
  {
    org: 'DataCamp & Internships',
    tag: 'Data & Backend',
    items: [
      { title: 'Data Engineer', issuer: 'DataCamp' },
      { title: 'Python for Data Science', issuer: 'DataCamp' },
      { title: 'Full Stack Web Development', issuer: 'Edunet × IBM × SRM AP', year: '2025', file: '/certs/fullstack-edunet.jpg' },
      { title: 'PHP Developer Internship', issuer: 'Seqtoo Software', year: '2025', file: '/certs/php-internship-seqtoo.jpg' },
      { title: 'Web Development Internship', issuer: 'Teachnook', year: '2024', file: '/certs/teachnook-web-development.pdf' },
    ],
  },
];

export type Hackathon = { name: string; award: string; file?: string };

export const hackathons: Hackathon[] = [
  { name: 'CodeStrom AI', award: 'Best UI Award' },
  { name: 'PixelSalad', award: 'Runner-Up', file: '/certs/hackathon-pixelsalad.jpg' },
  { name: 'ByteVerse 7.0', award: 'NIT Patna', file: '/certs/hackathon-byteverse.jpg' },
  { name: 'TesserX', award: 'NIT Patna' },
  { name: 'TechXcelerate', award: '' },
  { name: 'Hack With Gujarat', award: '' },
  { name: 'Aditya Birla Engenuity', award: '2025', file: '/certs/hackathon-aditya-birla.jpg' },
];

export const contact = {
  heading1: 'LET’S WORK',
  heading2: 'TOGETHER',
  blurb:
    'Open to Data Science, ML, Agentic AI, and automation roles — internships, freelance builds, or a good problem worth solving. Fastest way to reach me is email, or grab a 30-minute Zoom.',
  email: 'saubhagyakashyap44@gmail.com',
  // Scheduling — drop in a Zoom Scheduler / Calendly link and the “Book a Zoom”
  // tab will open it directly. Left empty → it falls back to an email request.
  scheduleUrl: 'https://cal.com/saubhagya-kashyap-zsjxjg/30min',
  timezone: 'IST (GMT+5:30)',
  availability: 'Open to opportunities · usually replies within a day',
};
