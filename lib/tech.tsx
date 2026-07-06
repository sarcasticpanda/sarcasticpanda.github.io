import type { IconType } from 'react-icons';
import {
  SiPython, SiJavascript, SiTypescript, SiPhp, SiCplusplus,
  SiReact, SiNextdotjs, SiNodedotjs, SiVite, SiTailwindcss,
  SiFastapi, SiFlask, SiStreamlit, SiSocketdotio,
  SiMysql, SiPostgresql, SiMongodb, SiSnowflake, SiRedis,
  SiPandas, SiNumpy, SiScikitlearn, SiScipy, SiPlotly, SiJupyter,
  SiOpencv, SiKeras, SiPytorch, SiTensorflow,
  SiClaude, SiGooglegemini, SiHuggingface, SiLangchain,
  SiDocker, SiGit, SiGithub, SiGithubactions, SiLinux,
  SiGooglecloud, SiGmail, SiGooglecalendar, SiWhatsapp,
  SiApacheairflow, SiN8N, SiHtml5, SiCss,
} from 'react-icons/si';
import { FaJava, FaDatabase, FaBrain, FaRobot, FaChartBar, FaNetworkWired } from 'react-icons/fa';

// Canonical (lowercased) tech name -> brand icon.
// Anything not found renders the generic fallback glyph.
const ICONS: Record<string, IconType> = {
  python: SiPython,
  javascript: SiJavascript,
  typescript: SiTypescript,
  java: FaJava,
  php: SiPhp,
  'c++': SiCplusplus,
  sql: FaDatabase,

  react: SiReact,
  'next.js': SiNextdotjs,
  nextjs: SiNextdotjs,
  'node.js': SiNodedotjs,
  node: SiNodedotjs,
  vite: SiVite,
  tailwind: SiTailwindcss,
  html: SiHtml5,
  css: SiCss,

  fastapi: SiFastapi,
  flask: SiFlask,
  streamlit: SiStreamlit,
  'socket.io': SiSocketdotio,
  rest: FaNetworkWired,

  mysql: SiMysql,
  postgresql: SiPostgresql,
  mongodb: SiMongodb,
  snowflake: SiSnowflake,
  redis: SiRedis,
  chromadb: FaDatabase,
  faiss: FaDatabase,

  pandas: SiPandas,
  numpy: SiNumpy,
  scipy: SiScipy,
  'scikit-learn': SiScikitlearn,
  plotly: SiPlotly,
  'power bi': FaChartBar,
  matplotlib: FaChartBar,
  seaborn: FaChartBar,
  jupyter: SiJupyter,

  opencv: SiOpencv,
  keras: SiKeras,
  pytorch: SiPytorch,
  tensorflow: SiTensorflow,
  yolov8: FaBrain,
  xgboost: FaBrain,
  lightgbm: FaBrain,
  optuna: FaBrain,

  openai: FaRobot,
  gemini: SiGooglegemini,
  'claude api': SiClaude,
  claude: SiClaude,
  groq: FaRobot,
  langchain: SiLangchain,
  langgraph: SiLangchain,
  huggingface: SiHuggingface,
  'sentence transformers': SiHuggingface,
  rag: FaRobot,
  crewai: FaRobot,

  docker: SiDocker,
  git: SiGit,
  github: SiGithub,
  'github actions': SiGithubactions,
  linux: SiLinux,
  'linux / shell': SiLinux,

  'google apis': SiGooglecloud,
  'google calendar api': SiGooglecalendar,
  'gmail api': SiGmail,
  'whatsapp cloud api': SiWhatsapp,
  airflow: SiApacheairflow,
  n8n: SiN8N,
};

/** Resolve a possibly-verbose tech label to an icon (exact, then fuzzy contains). */
export function resolveTechIcon(label: string): IconType {
  const key = label.trim().toLowerCase();
  if (ICONS[key]) return ICONS[key];
  // fuzzy: pick the longest matching known key contained in the label
  let best: { k: string; icon: IconType } | null = null;
  for (const k of Object.keys(ICONS)) {
    if (key.includes(k) && (!best || k.length > best.k.length)) best = { k, icon: ICONS[k] };
  }
  return best ? best.icon : FaDatabase;
}

/** Small tech chip: brand icon + label. */
export function TechChip({ label }: { label: string }) {
  const Icon = resolveTechIcon(label);
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-ink-800 px-2.5 py-1 text-xs text-mute-light transition-colors hover:border-orange/50 hover:text-bone">
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      {label}
    </span>
  );
}
