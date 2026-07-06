// Blog post metadata. Article bodies live in components/posts/<slug>.tsx
// (kept as TSX so posts render in static export with no extra MDX tooling).

export type PostMeta = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO
  readMinutes: number;
  tag: string;
};

export const posts: PostMeta[] = [
  {
    slug: 'how-xgboost-trees-work',
    title: 'How gradient-boosted trees actually work',
    excerpt:
      'XGBoost feels like cheating until the day it does something weird. Here is the from-scratch mental model — residuals, similarity scores, gain, and why the learning rate is really a humility knob.',
    date: '2026-06-14',
    readMinutes: 10,
    tag: 'Machine Learning',
  },
  {
    slug: 'graph-time-series-anomaly-detection',
    title: 'Graph-based anomaly detection for time series',
    excerpt:
      'Real systems are never one wiggly line. When dozens of series move as a system, the interesting failures are broken relationships — and that is exactly what a graph of time series is built to see.',
    date: '2026-06-02',
    readMinutes: 11,
    tag: 'Machine Learning',
  },
  {
    slug: 'xgboost-vs-lightgbm',
    title: 'XGBoost vs LightGBM: which gradient booster should you reach for?',
    excerpt:
      'They both win Kaggle competitions, but they grow trees in fundamentally different ways. A practical, from-experience breakdown of when leaf-wise beats level-wise — and when it quietly overfits you.',
    date: '2026-05-18',
    readMinutes: 9,
    tag: 'Machine Learning',
  },
  {
    slug: 'building-rakshak',
    title: 'Building Rakshak: real-time crowd safety with YOLOv8',
    excerpt:
      'Counting 500 people in a frame is the easy part. Turning those boxes into a trustworthy NORMAL / WARNING / CRITICAL signal — before a stampede — is where the real engineering lives.',
    date: '2026-02-02',
    readMinutes: 11,
    tag: 'Computer Vision',
  },
  {
    slug: 'zero-hallucination-rag',
    title: 'A zero-hallucination RAG broker on a 100% free stack',
    excerpt:
      'How I wired BeautifulSoup, FAISS, and a small LLM into a property assistant that never invents listings — and then let it book its own site visits through the Google Calendar and Gmail APIs.',
    date: '2026-03-20',
    readMinutes: 10,
    tag: 'GenAI',
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}
