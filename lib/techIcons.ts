import {
  siAngular,
  siApachetomcat,
  siBootstrap,
  siJavascript,
  siJupyter,
  siLangchain,
  siOllama,
  siStreamlit,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siOdoo,
  siOpencv,
  siOpenjdk,
  siPandas,
  siPhp,
  siPostgresql,
  siPrestashop,
  siPython,
  siReact,
  siScikitlearn,
  siSpringboot,
  siTailwindcss,
  siTypescript,
  siYolo,
} from "simple-icons";

/** Brand logos come from Simple Icons (CC0). `color` overrides brand colours that vanish on a dark background. */
export type TechIcon = { title: string; path: string; color: string; evenOdd?: boolean };

const icon = (i: { title: string; path: string; hex: string }, color?: string): TechIcon => ({
  title: i.title,
  path: i.path,
  color: color ?? `#${i.hex}`,
});

// Not in Simple Icons (trademark removals) or no brand: simple 24×24 stand-ins.
const oracle: TechIcon = {
  title: "Oracle",
  color: "#F80000",
  evenOdd: true,
  // Oracle's capsule-ring shape
  path: "M7.08 6.5h9.84a5.5 5.5 0 1 1 0 11H7.08a5.5 5.5 0 1 1 0-11Zm.22 2.6a2.9 2.9 0 1 0 0 5.8h9.4a2.9 2.9 0 1 0 0-5.8H7.3Z",
};
const chat: TechIcon = {
  title: "NLP",
  color: "#4de1ff",
  path: "M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm3.5 6.25a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5Zm4.5 0a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5Zm4.5 0a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5Z",
};

const LIGHT = "#e8f1fb";

const ICONS: Record<string, TechIcon> = {
  java: icon(siOpenjdk, "#ED8B00"),
  "spring boot": icon(siSpringboot),
  python: icon(siPython, "#4B8BBE"),
  nodejs: icon(siNodedotjs),
  "node.js": icon(siNodedotjs),
  php: icon(siPhp, "#8892BF"),
  prestashop: icon(siPrestashop),
  "java servlet": icon(siApachetomcat),
  "react js": icon(siReact),
  react: icon(siReact),
  "next js": icon(siNextdotjs, LIGHT),
  "next.js": icon(siNextdotjs, LIGHT),
  angular: icon(siAngular, "#DD0031"),
  javascript: icon(siJavascript),
  typescript: icon(siTypescript),
  "tailwind css": icon(siTailwindcss),
  bootstrap: icon(siBootstrap, "#8C68CD"),
  mysql: icon(siMysql, "#5B9BD5"),
  postgresql: icon(siPostgresql, "#5D8BE8"),
  oracle,
  nosql: icon(siMongodb),
  mongodb: icon(siMongodb),
  pandas: icon(siPandas, LIGHT),
  "scikit-learn": icon(siScikitlearn),
  yolo: icon(siYolo, "#7B8CFF"),
  opencv: icon(siOpencv, "#8A6DFF"),
  nlp: chat,
  chatbots: chat,
  odoo: icon(siOdoo, "#B07AA1"),
  langchain: icon(siLangchain),
  ollama: icon(siOllama, LIGHT),
  streamlit: icon(siStreamlit),
  jupyter: icon(siJupyter),
};

/**
 * Logos for a skill label. "Java / Spring Boot" → [Java, Spring Boot];
 * text in parentheses is ignored ("Odoo (CRM, …)" → Odoo). Unknown names are skipped.
 */
export function iconsFor(label: string): TechIcon[] {
  const seen = new Set<TechIcon>();
  for (const part of label.replace(/\(.*?\)/g, "").split("/")) {
    const hit = ICONS[part.trim().toLowerCase()];
    if (hit) seen.add(hit);
  }
  return [...seen];
}
