import React from "react";
import type { IconType } from "react-icons";
import {
  SiJavascript,
  SiTypescript,
  SiPython,
  SiCplusplus,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiFastapi,
  SiFlask,
  SiExpress,
  SiTailwindcss,
  SiFirebase,
  SiSupabase,
  SiPrisma,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiRedis,
  SiLangchain,
  SiLanggraph,
  SiDocker,
  SiJenkins,
  SiTerraform,
  SiKubernetes,
  SiGit,
  SiGithub,
  SiVercel,
  SiGo,
  SiGnubash,
  SiLinux,
  SiHtml5,
  SiSqlite,
  SiPrometheus,
  SiGooglegemini,
  SiClerk,
  SiSocketdotio,
} from "react-icons/si";
import { FaJava, FaAws, FaCss3Alt } from "react-icons/fa6";
import {
  TbDatabase,
  TbCloudUpload,
  TbApi,
  TbVectorTriangle,
  TbMicrophone,
  TbWaveSine,
  TbVolume,
  TbCircleDot,
} from "react-icons/tb";

export type IconComponent =
  | IconType
  | React.ComponentType<{
      size?: number;
      className?: string;
      style?: React.CSSProperties;
      "aria-hidden"?: boolean | "true" | "false";
    }>;

export interface TechIconConfig {
  icon: IconComponent;
  color: string;
  name: string;
}

/**
 * Authentic ChromaDB brand icon built with React.createElement for pure .ts compatibility
 */
function ChromaDbIcon({
  size = 18,
  className = "",
  style,
  "aria-hidden": ariaHidden,
}: {
  size?: number;
  className?: string;
  style?: React.CSSProperties;
  "aria-hidden"?: boolean | "true" | "false";
}) {
  return React.createElement(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      className,
      style,
      "aria-hidden": ariaHidden,
    },
    React.createElement("circle", { cx: 8, cy: 8.5, r: 5, fill: "#FF007F" }),
    React.createElement("circle", { cx: 16, cy: 8.5, r: 5, fill: "#FFE600" }),
    React.createElement("circle", { cx: 12, cy: 15.5, r: 5, fill: "#00D2FF" })
  );
}

/**
 * Authentic Groq brand icon built with React.createElement for pure .ts compatibility
 */
function GroqIcon({
  size = 18,
  className = "",
  style,
  "aria-hidden": ariaHidden,
}: {
  size?: number;
  className?: string;
  style?: React.CSSProperties;
  "aria-hidden"?: boolean | "true" | "false";
}) {
  return React.createElement(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      className,
      style,
      "aria-hidden": ariaHidden,
    },
    React.createElement("rect", { width: 24, height: 24, rx: 4, fill: "#F55036" }),
    React.createElement("path", {
      d: "M12.5 6.5C9.46 6.5 7 8.96 7 12s2.46 5.5 5.5 5.5c2.4 0 4.45-1.54 5.18-3.7h-2.18c-.56 1.05-1.68 1.76-2.97 1.76-1.89 0-3.44-1.53-3.47-3.41h8.89c.04-.37.05-.58.05-.65 0-3.04-2.46-5.5-5.5-5.5zm-3.47 4.41c.15-1.77 1.63-3.16 3.47-3.16s3.32 1.39 3.47 3.16H9.03z",
      fill: "#FFFFFF",
    })
  );
}

/**
 * Default neutral dot icon for technologies without dedicated brand logos
 */
export const FallbackIcon: IconComponent = TbCircleDot;
export const FALLBACK_COLOR = "#A1A1AA";

export const techIconsMap: Record<string, TechIconConfig> = {
  // Required core technologies
  javascript: { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  typescript: { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  python: { name: "Python", icon: SiPython, color: "#3776AB" },
  cplusplus: { name: "C++", icon: SiCplusplus, color: "#00599C" },
  cpp: { name: "C++", icon: SiCplusplus, color: "#00599C" },
  "c++": { name: "C++", icon: SiCplusplus, color: "#00599C" },
  java: { name: "Java", icon: FaJava, color: "#ED8B00" },
  sql: { name: "SQL", icon: TbDatabase, color: "#00758F" },
  react: { name: "React", icon: SiReact, color: "#61DAFB" },
  nextjs: { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
  "next.js": { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
  nodejs: { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
  "node.js": { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
  fastapi: { name: "FastAPI", icon: SiFastapi, color: "#009688" },
  flask: { name: "Flask", icon: SiFlask, color: "#FFFFFF" },
  express: { name: "Express", icon: SiExpress, color: "#FFFFFF" },
  "express.js": { name: "Express", icon: SiExpress, color: "#FFFFFF" },
  tailwindcss: { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
  "tailwind css": { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
  firebase: { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
  supabase: { name: "Supabase", icon: SiSupabase, color: "#3ECF8E" },
  prisma: { name: "Prisma", icon: SiPrisma, color: "#5A67D8" },
  postgresql: { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
  postgres: { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
  mysql: { name: "MySQL", icon: SiMysql, color: "#4479A1" },
  mongodb: { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  redis: { name: "Redis", icon: SiRedis, color: "#DC382D" },
  chromadb: { name: "ChromaDB", icon: ChromaDbIcon, color: "#00D2FF" },
  chroma: { name: "ChromaDB", icon: ChromaDbIcon, color: "#00D2FF" },
  langchain: { name: "LangChain", icon: SiLangchain, color: "#2ECC71" },
  langgraph: { name: "LangGraph", icon: SiLanggraph, color: "#FF9900" },
  docker: { name: "Docker", icon: SiDocker, color: "#2496ED" },
  jenkins: { name: "Jenkins", icon: SiJenkins, color: "#D24939" },
  terraform: { name: "Terraform", icon: SiTerraform, color: "#844FBA" },
  aws: { name: "AWS", icon: FaAws, color: "#FF9900" },
  "aws ec2": { name: "AWS EC2", icon: FaAws, color: "#FF9900" },
  "aws (ec2, s3, iam)": { name: "AWS", icon: FaAws, color: "#FF9900" },
  kubernetes: { name: "Kubernetes", icon: SiKubernetes, color: "#326CE5" },
  "kubernetes (eks)": { name: "Kubernetes", icon: SiKubernetes, color: "#326CE5" },
  git: { name: "Git", icon: SiGit, color: "#F05032" },
  github: { name: "GitHub", icon: SiGithub, color: "#FFFFFF" },
  vercel: { name: "Vercel", icon: SiVercel, color: "#FFFFFF" },
  groq: { name: "Groq", icon: GroqIcon, color: "#F55036" },

  // Additional portfolio skills and project tags
  "docker compose": { name: "Docker Compose", icon: SiDocker, color: "#2496ED" },
  "github webhooks": { name: "GitHub Webhooks", icon: SiGithub, color: "#FFFFFF" },
  "gemini api": { name: "Gemini API", icon: SiGooglegemini, color: "#8E75FF" },
  gemini: { name: "Gemini", icon: SiGooglegemini, color: "#8E75FF" },
  clerk: { name: "Clerk", icon: SiClerk, color: "#6C47FF" },
  uploadthing: { name: "UploadThing", icon: TbCloudUpload, color: "#E11D48" },
  asyncio: { name: "AsyncIO", icon: SiPython, color: "#3776AB" },
  go: { name: "Go", icon: SiGo, color: "#00ADD8" },
  "go (basics)": { name: "Go", icon: SiGo, color: "#00ADD8" },
  bash: { name: "Bash", icon: SiGnubash, color: "#4EAA25" },
  linux: { name: "Linux", icon: SiLinux, color: "#FCC624" },
  "linux/bash": { name: "Linux/Bash", icon: SiLinux, color: "#FCC624" },
  html5: { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
  html: { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
  css3: { name: "CSS3", icon: FaCss3Alt, color: "#1572B6" },
  css: { name: "CSS3", icon: FaCss3Alt, color: "#1572B6" },
  sqlite: { name: "SQLite", icon: SiSqlite, color: "#003B57" },
  prometheus: { name: "Prometheus", icon: SiPrometheus, color: "#E6522C" },
  websockets: { name: "WebSockets", icon: SiSocketdotio, color: "#F59E0B" },
  "restful apis": { name: "RESTful APIs", icon: TbApi, color: "#3B82F6" },
  "vector search": { name: "Vector Search", icon: TbVectorTriangle, color: "#8B5CF6" },
  "groq whisper": { name: "Groq Whisper", icon: TbMicrophone, color: "#F55036" },
  "groq whisper/llama": { name: "Groq", icon: GroqIcon, color: "#F55036" },
  whisper: { name: "Whisper", icon: TbMicrophone, color: "#10B981" },
  "cartesia tts": { name: "Cartesia TTS", icon: TbVolume, color: "#EC4899" },
  "silero vad": { name: "Silero VAD", icon: TbWaveSine, color: "#A855F7" },
  ragas: { name: "RAGAS", icon: TbCircleDot, color: "#F59E0B" },
};

/**
 * Normalizes input name for consistent key resolution
 */
function normalizeTechKey(name: string): string {
  return name.toLowerCase().trim();
}

/**
 * Secondary normalization removing punctuation and spaces
 */
function stripTechKey(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]/g, "");
}

/**
 * Central lookup function: retrieves icon component and brand color for a given tech name.
 * Falls back to neutral dot icon if unmapped.
 */
export function getTechIcon(name: string): TechIconConfig {
  const directKey = normalizeTechKey(name);
  if (techIconsMap[directKey]) {
    return techIconsMap[directKey];
  }

  const strippedKey = stripTechKey(name);
  if (techIconsMap[strippedKey]) {
    return techIconsMap[strippedKey];
  }

  // Substring or prefix matching
  for (const [key, config] of Object.entries(techIconsMap)) {
    if (directKey.startsWith(key) || key.startsWith(directKey)) {
      return config;
    }
  }

  return {
    name,
    icon: FallbackIcon,
    color: FALLBACK_COLOR,
  };
}
