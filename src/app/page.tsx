"use client";

import {
  Check,
  Copy,
  Download,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";
import { useEffect, useState, useRef, useCallback } from "react";

type PlateKey = "profile" | "projects" | "skills" | "education" | "contact";
type ViewMode = "experience" | "recruiter";

const VIEW_MODE_STORAGE_KEY = "girish-portfolio-view-mode";
const CV_PDF_HREF = "/Girish_Sharma_CV.pdf";
const CV_PDF_FILENAME = "Girish_Sharma_CV.pdf";

interface ProjectItem {
  title: string;
  subtitle?: string;
  status?: string;
  description: string;
  architecture: string;
  stack: string[];
  repoUrl?: string;
  repoNote?: string;
}

interface SlotGeometry {
  x: number;
  y: number;
  width: number;
  height: number;
  scale: number;
  opacity: number;
  zIndex: number;
}

const PROFILE = {
  name: "Girish Sharma",
  role: "Full-Stack & AI Developer",
  positioning:
    "Building type-safe web & mobile apps with production PyTorch & Hugging Face APIs.",
  location: "Dulari, Itahari",
  phone: "+977-9763500156",
  phoneHref: "tel:+9779763500156",
  email: "business.gs312@gmail.com",
  emailHref: "mailto:business.gs312@gmail.com",
  linkedin: "https://www.linkedin.com/in/girish-sharma-502a0b33a",
  github: "https://github.com/Har-Ness-0",
  availability: "Open to internships, freelance work, and collaboration.",
  summary:
    "Full-stack developer building type-safe web and cross-platform mobile applications with integrated AI features. Experienced designing relational and NoSQL data models, writing APIs in Node.js and FastAPI, and shipping interfaces in React, Next.js, and React Native (dropping into native Swift when needed). Focused on serving PyTorch and Hugging Face models cleanly through maintainable backend endpoints.",
  references: "Available upon request.",
};

const EDUCATION = {
  institution: "Itahari International College",
  partnership: "Partnership with London Metropolitan University",
  location: "Dulari, Itahari",
  degree: "Bachelor of Science with Honours in Computing",
  timeline: "Present",
  coursework: [
    "Programming (Python, Java, C#)",
    "Databases and SQL",
    "Web and mobile development",
    "Software engineering",
    "Networking and cybersecurity",
    "Systems analysis",
    "AI, cloud, and data modules",
  ],
};

const TECHNICAL_SKILLS: { category: string; items: string[] }[] = [
  {
    category: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "Java", "Swift", "C++"],
  },
  {
    category: "Front-end & Mobile",
    items: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "HTML5",
      "CSS",
      "Three.js",
      "React Native",
      "Expo",
    ],
  },
  {
    category: "Backend & APIs",
    items: [
      "Node.js",
      "Express",
      "FastAPI",
      "tRPC",
      "RESTful APIs",
      "GraphQL",
      "Clerk",
    ],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Supabase"],
  },
  {
    category: "AI & Machine Learning",
    items: [
      "PyTorch",
      "Hugging Face",
      "scikit-learn",
      "OpenCV",
      "Open3D",
      "NumPy",
      "Pandas",
      "Jupyter",
    ],
  },
  {
    category: "Cloud, DevOps & Tools",
    items: [
      "Docker",
      "Git",
      "GitHub",
      "Vercel",
      "Netlify",
      "Heroku",
      "Cloudflare R2",
      "Azure",
      "Linux",
      "npm",
      "Postman",
      "JWT",
      "Webpack",
    ],
  },
  {
    category: "IoT & Design",
    items: ["ESP32", "MQTT", "Figma"],
  },
];

const ADDITIONAL_CREATIVE = [
  { label: "Video Editing", value: "Premiere Pro, After Effects" },
  { label: "Vector Graphics", value: "Adobe Illustrator" },
  { label: "3D Modeling", value: "Blender" },
];

const SOFT_SKILLS = [
  "Creativity",
  "Communication",
  "Emotional Intelligence",
  "Adaptability",
  "Collaboration and team work",
  "Curiosity & Inquisitiveness",
  "Problem solving",
];

const CORE_STACK = [
  "TypeScript",
  "Python",
  "Next.js",
  "React Native",
  "Swift",
  "FastAPI",
  "PyTorch",
  "Hugging Face",
  "PostgreSQL",
  "Docker",
];

const PROJECTS: ProjectItem[] = [
  {
    title: "Sonance",
    subtitle: "AI Text-to-Speech & Voice Cloning Platform",
    description:
      "Full-stack AI speech platform supporting custom voice cloning from audio recordings, natural speech synthesis, and persistent generation history.",
    architecture:
      "End-to-end type-safe tRPC API with Clerk auth, Cloudflare R2 audio asset storage, and Chatterbox TTS inference.",
    stack: [
      "Next.js",
      "TypeScript",
      "tRPC",
      "Clerk",
      "Cloudflare R2",
      "Chatterbox TTS",
    ],
    repoUrl: "https://github.com/Har-Ness-0/Sonance",
  },
  {
    title: "Forensics AR",
    subtitle: "3D Room Scanning & Reconstruction App",
    status: "In Progress",
    description:
      "Cross-platform mobile app for scanning physical rooms and reconstructing them into measured 3D environments for forensic scene documentation.",
    architecture:
      "Expo/React Native & native Swift frame capture → FastAPI + Open3D photogrammetric mesh pipeline → interactive Three.js viewer.",
    stack: ["Expo", "React Native", "Swift", "FastAPI", "Open3D", "Three.js"],
    repoNote: "Private repo",
  },
  {
    title: "Food to Nutrition AI Pipeline",
    status: "In Development",
    description:
      "Computer-vision pipeline estimating meal nutritional values directly from food photos or video clips.",
    architecture:
      "PyTorch & Hugging Face image segmentation + depth estimation for portion sizing, matched against USDA FoodData Central via FastAPI.",
    stack: ["Python", "PyTorch", "Hugging Face", "FastAPI"],
    repoNote: "Active build",
  },
  {
    title: "FlyBot",
    subtitle: "Cloud-Controlled Autonomous ESP32 Robot",
    status: "In Progress",
    description:
      "Autonomous ESP32 hardware platform driven by a cloud-hosted neural network for closed-loop real-time navigation.",
    architecture:
      "Low-latency MQTT sensor telemetry streamed from ESP32 (C++) to an Azure Python inference service returning live motor commands.",
    stack: ["ESP32", "C++", "MQTT", "Azure", "Python"],
    repoNote: "Active build",
  },
  {
    title: "VinoVeritas",
    subtitle: "Wine Cellar E-Commerce & REST API",
    description:
      "Full-stack MERN boutique wine storefront with catalog search/filtering, tasting notes, cart & wishlist persistence, and a hardened backend REST API.",
    architecture:
      "React storefront paired with Express + MongoDB API featuring JWT auth, bcryptjs hashing, admin-guarded catalog CRUD, and Node tests.",
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    repoUrl: "https://github.com/Har-Ness-0/VinoVeritas",
  },
  {
    title: "ThinkBoard",
    subtitle: "Full-Stack Notes Web Application",
    status: "04/24 – 05/24",
    description:
      "Full-stack MERN web application focused on clean REST API structure, request protection, and environment-driven configuration.",
    architecture:
      "React + Tailwind CSS frontend consuming a rate-limited REST API with modular backend structure and .env configuration.",
    stack: ["React", "Tailwind CSS", "REST API", "MongoDB"],
    repoUrl: "https://github.com/Har-Ness-0/ThinkBoard-MERN",
  },
];

function CopyEmailButton({
  email,
  compact = false,
  className = "",
}: {
  email: string;
  compact?: boolean;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API may be unavailable in insecure contexts.
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "Email copied to clipboard" : "Copy email address"}
      className={`inline-flex cursor-pointer items-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60 ${className}`}
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 text-sky-300" strokeWidth={2} />
      ) : (
        <Copy className="h-3.5 w-3.5" strokeWidth={1.6} />
      )}
      {!compact && <span>{copied ? "Copied" : "Copy"}</span>}
      <span className="sr-only" aria-live="polite">
        {copied ? "Email copied" : ""}
      </span>
    </button>
  );
}

function InlineList({
  items,
  className = "",
}: {
  items: string[];
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap items-baseline gap-y-1 ${className}`}>
      {items.map((item, idx) => (
        <span key={item} className="inline-flex items-baseline whitespace-nowrap">
          <span>{item}</span>
          {idx < items.length - 1 && (
            <span aria-hidden="true" className="mx-1.5 text-white/25">
              ·
            </span>
          )}
        </span>
      ))}
    </div>
  );
}

function ProjectStatus({ status }: { status: string }) {
  const isActive = status === "In Progress" || status === "In Development";
  if (isActive) {
    return (
      <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-medium text-sky-300/90">
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-[2px] bg-sky-400/90"
        />
        {status}
      </span>
    );
  }
  return (
    <span className="shrink-0 whitespace-nowrap tabular-nums text-xs text-white/55">
      {status}
    </span>
  );
}

const PLATES: { key: PlateKey; label: string }[] = [
  { key: "profile", label: "Profile" },
  { key: "projects", label: "Projects" },
  { key: "skills", label: "Skills" },
  { key: "education", label: "Education" },
  { key: "contact", label: "Contact" },
];

function getSlotGeometry(rel: number, w: number, h: number): SlotGeometry {
  const mainW = Math.min(1160, Math.max(320, Math.round(w * 0.78)));
  const mainH = Math.min(760, Math.max(460, Math.round(h * 0.82)));

  switch (rel) {
    case 0:
      return {
        x: 0,
        y: 0,
        width: mainW,
        height: mainH,
        scale: 1,
        opacity: 1,
        zIndex: 30,
      };
    case 1:
      return {
        x: Math.round(w * 0.5 - w * 0.04 - 120),
        y: Math.round(-h * 0.5 + h * 0.13 + 140),
        width: 240,
        height: 280,
        scale: 1,
        opacity: 1,
        zIndex: 24,
      };
    case 2:
      return {
        x: Math.round(w * 0.5 - w * 0.035 - 130),
        y: Math.round(h * 0.5 - h * 0.12 - 150),
        width: 260,
        height: 300,
        scale: 1,
        opacity: 1,
        zIndex: 22,
      };
    case 3:
      return {
        x: Math.round(-w * 0.5 + w * 0.04 + 110),
        y: Math.round(h * 0.5 - h * 0.13 - 120),
        width: 220,
        height: 240,
        scale: 1,
        opacity: 1,
        zIndex: 22,
      };
    default:
      return {
        x: Math.round(-w * 0.5 + w * 0.035 + 140),
        y: Math.round(-h * 0.5 + h * 0.14 + 180),
        width: 280,
        height: 360,
        scale: 1,
        opacity: 1,
        zIndex: 24,
      };
  }
}

function getRelativeProgress(index: number, pos: number): number {
  return (((index - pos) % PLATES.length) + PLATES.length) % PLATES.length;
}

function interpolateSlot(
  index: number,
  pos: number,
  w: number,
  h: number
): Omit<SlotGeometry, "zIndex"> {
  const s = getRelativeProgress(index, pos);
  const lo = Math.floor(s) % PLATES.length;
  const hi = (lo + 1) % PLATES.length;
  const frac = s - Math.floor(s);
  const t = frac * frac * (3 - 2 * frac);

  const a = getSlotGeometry(lo, w, h);
  const b = getSlotGeometry(hi, w, h);

  return {
    x: Math.round(a.x + (b.x - a.x) * t),
    y: Math.round(a.y + (b.y - a.y) * t),
    width: Math.round(a.width + (b.width - a.width) * t),
    height: Math.round(a.height + (b.height - a.height) * t),
    scale: a.scale + (b.scale - a.scale) * t,
    opacity: a.opacity + (b.opacity - a.opacity) * t,
  };
}

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

const REF_W = 1920;
const REF_H = 980;

function OrbitalPlate({
  plate,
  index,
  activeIndex,
  inCarousel,
  isPortraitMobile,
  carouselPos,
  stageFade,
  vpW,
  vpH,
  onSelectPlate,
  onScrollToTop,
}: {
  plate: { key: PlateKey; label: string };
  index: number;
  activeIndex: number;
  inCarousel: boolean;
  isPortraitMobile: boolean;
  carouselPos: MotionValue<number>;
  stageFade: MotionValue<number>;
  vpW: MotionValue<number>;
  vpH: MotionValue<number>;
  onSelectPlate: (plateIndex: number) => void;
  onScrollToTop: () => void;
}) {
  const rel = (index - activeIndex + PLATES.length) % PLATES.length;
  const isActive = inCarousel && activeIndex === index;

  const mainW = useTransform(vpW, (w) =>
    isPortraitMobile
      ? Math.max(280, Math.round(w * 0.92))
      : Math.min(1160, Math.max(320, Math.round(w * 0.78)))
  );
  const mainH = useTransform(vpH, (h) =>
    isPortraitMobile
      ? Math.max(420, Math.round(h * 0.76))
      : Math.min(760, Math.max(460, Math.round(h * 0.82)))
  );

  const x = useTransform(
    [carouselPos, vpW, vpH],
    ([pos, w, h]: number[]) =>
      isPortraitMobile ? 0 : interpolateSlot(index, pos, w, h).x
  );
  const y = useTransform(
    [carouselPos, vpW, vpH],
    ([pos, w, h]: number[]) =>
      isPortraitMobile ? 20 : interpolateSlot(index, pos, w, h).y
  );
  const width = useTransform(
    [carouselPos, vpW, vpH],
    ([pos, w, h]: number[]) =>
      isPortraitMobile
        ? Math.max(280, Math.round(w * 0.92))
        : interpolateSlot(index, pos, w, h).width
  );
  const height = useTransform(
    [carouselPos, vpW, vpH],
    ([pos, w, h]: number[]) =>
      isPortraitMobile
        ? Math.max(420, Math.round(h * 0.76))
        : interpolateSlot(index, pos, w, h).height
  );
  const scale = useTransform(
    [carouselPos, vpW, vpH],
    ([pos, w, h]: number[]) =>
      isPortraitMobile ? 1 : interpolateSlot(index, pos, w, h).scale
  );

  const zIndex = useTransform(carouselPos, (pos) => {
    const s = getRelativeProgress(index, pos);
    const dist = Math.min(s, PLATES.length - s);
    return Math.round(40 - dist * 8);
  });

  const fullOpacity = useTransform(carouselPos, (pos) => {
    const s = getRelativeProgress(index, pos);
    const dist = Math.min(s, PLATES.length - s);
    return 1 - clamp01((dist - 0.05) / 0.19);
  });

  const previewOpacity = useTransform(carouselPos, (pos) => {
    const s = getRelativeProgress(index, pos);
    const dist = Math.min(s, PLATES.length - s);
    return clamp01((dist - 0.55) / 0.27);
  });

  const fullDisplay = useTransform(fullOpacity, (v) =>
    v <= 0.01 ? "none" : "flex"
  );
  const previewDisplay = useTransform(previewOpacity, (v) =>
    v <= 0.01 ? "none" : "flex"
  );

  return (
    <motion.div
      role={isActive ? undefined : "button"}
      tabIndex={inCarousel && !isActive ? 0 : -1}
      aria-label={isActive ? undefined : `Open ${plate.label} section`}
      style={{
        x,
        y,
        width,
        height,
        scale,
        opacity: stageFade,
        zIndex,
      }}
      onClick={() => {
        if (inCarousel && !isActive) {
          onSelectPlate(index);
        }
      }}
      onKeyDown={(e) => {
        if (inCarousel && !isActive && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onSelectPlate(index);
        }
      }}
      className={`absolute flex flex-col overflow-hidden rounded-[2rem] border border-white/10 shadow-[0_0_60px_rgba(0,0,0,0.45)] backdrop-blur-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60 ${
        isPortraitMobile && !isActive ? "hidden" : ""
      } ${
        inCarousel ? "pointer-events-auto" : "pointer-events-none"
      } ${
        isActive
          ? "bg-[#0d152a]/75"
          : "cursor-pointer bg-[#091022]/65 transition-[border-color] duration-200 hover:border-white/25"
      }`}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/10 to-transparent opacity-30" />
      <div className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/10" />

      {/* Active Full Content */}
      <motion.div
        style={{
          opacity: fullOpacity,
          display: fullDisplay,
          width: mainW,
          height: mainH,
        }}
        className={`absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 flex-col px-4 py-4 sm:px-8 sm:py-7 ${
          isActive ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4 sm:gap-4">
          <div>
            <h2 className="font-heading text-xl font-semibold tracking-tight text-white">
              {PROFILE.name}
            </h2>
            <p className="text-sm text-blue-200/80">{PROFILE.role}</p>
          </div>

          <div
            role="tablist"
            aria-label="Portfolio sections"
            className="inline-flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-lg border border-white/10 bg-white/[0.03] p-1"
          >
            {PLATES.map((tab, tabIndex) => {
              const tabActive = tabIndex === activeIndex;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={tabActive}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectPlate(tabIndex);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowRight") {
                      e.preventDefault();
                      onSelectPlate((tabIndex + 1) % PLATES.length);
                    } else if (e.key === "ArrowLeft") {
                      e.preventDefault();
                      onSelectPlate(
                        (tabIndex - 1 + PLATES.length) % PLATES.length
                      );
                    }
                  }}
                  className={`shrink-0 cursor-pointer rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60 ${
                    tabActive
                      ? "bg-white/12 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
                      : "text-white/65 hover:bg-white/[0.06] hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
            <span aria-hidden="true" className="mx-0.5 h-4 w-px shrink-0 bg-white/10" />
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onScrollToTop();
              }}
              className="shrink-0 cursor-pointer rounded-md px-2.5 py-1.5 text-[13px] font-medium text-white/60 transition-colors hover:bg-white/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60"
            >
              Top
            </button>
          </div>
        </div>

        <div
          data-plate-scroll
          className="mt-5 flex-1 min-h-0 overflow-y-auto pr-1"
        >
          {plate.key === "profile" && (
            <div className="flex flex-col gap-3.5">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 sm:px-5 sm:py-4">
                <p className="font-heading text-sm font-semibold tracking-tight text-blue-100/90">
                  Profile
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-white/85">
                  {PROFILE.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
                <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div>
                    <p className="font-heading text-sm font-semibold tracking-tight text-blue-100/90">
                      Featured Projects
                    </p>
                    <div className="mt-2.5 flex flex-col gap-2">
                      {PROJECTS.slice(0, 4).map((project) => (
                        <div
                          key={project.title}
                          className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-sm font-medium text-white">
                              {project.title}
                              {project.subtitle && (
                                <>
                                  <span
                                    aria-hidden="true"
                                    className="mx-1.5 text-white/25"
                                  >
                                    ·
                                  </span>
                                  <span className="font-normal text-white/65">
                                    {project.subtitle}
                                  </span>
                                </>
                              )}
                            </span>
                            {project.status && (
                              <ProjectStatus status={project.status} />
                            )}
                          </div>
                          <InlineList
                            items={project.stack}
                            className="mt-1 text-xs text-white/70"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectPlate(1)}
                    className="mt-3 cursor-pointer self-start rounded-sm text-[13px] font-medium text-blue-200/90 transition-colors hover:text-blue-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60"
                  >
                    View all {PROJECTS.length} projects →
                  </button>
                </div>

                <div className="flex flex-col gap-3.5">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="font-heading text-sm font-semibold tracking-tight text-blue-100/90">
                      Education
                    </p>
                    <p className="mt-2 text-[15px] font-medium text-white">
                      {EDUCATION.degree}
                    </p>
                    <p className="mt-1 text-[13px] text-white/80">
                      {EDUCATION.institution} · {EDUCATION.partnership}
                    </p>
                    <p className="mt-1 text-xs text-blue-200/80">
                      {EDUCATION.location} · {EDUCATION.timeline}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-heading text-sm font-semibold tracking-tight text-blue-100/90">
                        Core Stack
                      </p>
                      <button
                        type="button"
                        onClick={() => onSelectPlate(2)}
                        className="cursor-pointer rounded-sm text-[13px] font-medium text-blue-200/90 transition-colors hover:text-blue-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60"
                      >
                        All skills →
                      </button>
                    </div>
                    <InlineList
                      items={CORE_STACK}
                      className="mt-2.5 text-[13.5px] leading-relaxed text-blue-100/90"
                    />
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="font-heading text-sm font-semibold tracking-tight text-blue-100/90">
                      Availability
                    </p>
                    <p className="mt-2 text-sm text-white/85">
                      {PROFILE.availability}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {plate.key === "projects" && (
            <div className="flex flex-col gap-3.5">
              <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
                {PROJECTS.map((project) => (
                  <div
                    key={project.title}
                    className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/5 p-4"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-heading text-[15px] font-semibold tracking-tight text-white">
                            {project.title}
                          </h3>
                          {project.subtitle && (
                            <p className="mt-0.5 text-xs text-blue-200/75">
                              {project.subtitle}
                            </p>
                          )}
                        </div>
                        {project.status && (
                          <ProjectStatus status={project.status} />
                        )}
                      </div>
                      <p className="mt-2 text-[13.5px] leading-relaxed text-white/85">
                        {project.description}
                      </p>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-blue-100/75">
                        {project.architecture}
                      </p>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2.5">
                      <InlineList
                        items={project.stack}
                        className="text-xs leading-relaxed text-white/65"
                      />
                      {project.repoUrl ? (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex shrink-0 items-center gap-1 rounded-sm text-xs font-medium text-blue-200 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60"
                        >
                          <span>Source</span>
                          <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.6} />
                        </a>
                      ) : project.repoNote ? (
                        <span className="shrink-0 text-xs text-white/50">
                          {project.repoNote}
                        </span>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-[13.5px] text-white/80">
                <span>See more projects and repositories on GitHub</span>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-sm font-medium text-blue-200 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60"
                >
                  <span>github.com/Har-Ness-0</span>
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
                </a>
              </div>
            </div>
          )}

          {plate.key === "skills" && (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {TECHNICAL_SKILLS.map((group) => (
                <div
                  key={group.category}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                >
                  <p className="font-heading text-sm font-semibold tracking-tight text-blue-100/90">
                    {group.category}
                  </p>
                  <InlineList
                    items={group.items}
                    className="mt-1.5 text-sm leading-relaxed text-white/85"
                  />
                </div>
              ))}

              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                <p className="font-heading text-sm font-semibold tracking-tight text-blue-100/90">
                  Additional & Creative
                </p>
                <div className="mt-1.5 flex flex-col gap-1 text-[13.5px] text-white/80">
                  {ADDITIONAL_CREATIVE.map((item) => (
                    <div key={item.label} className="flex justify-between gap-2">
                      <span className="text-white/60">{item.label}</span>
                      <span className="text-right text-blue-100/90">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 md:col-span-2">
                <p className="font-heading text-sm font-semibold tracking-tight text-blue-100/90">
                  Soft Skills
                </p>
                <InlineList
                  items={SOFT_SKILLS}
                  className="mt-1.5 text-sm leading-relaxed text-white/85"
                />
              </div>
            </div>
          )}

          {plate.key === "education" && (
            <div className="flex flex-col gap-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-heading text-sm font-semibold tracking-tight text-blue-100/90">
                      Education
                    </p>
                    <h3 className="font-heading mt-2 text-lg font-semibold tracking-tight text-white">
                      {EDUCATION.degree}
                    </h3>
                    <p className="mt-1 text-[15px] text-white/80">
                      {EDUCATION.institution}
                    </p>
                    <p className="mt-0.5 text-[13.5px] text-white/60">
                      {EDUCATION.partnership}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-blue-200/90">
                      <GraduationCap
                        className="h-4 w-4"
                        strokeWidth={1.5}
                      />
                      {EDUCATION.timeline}
                    </span>
                    <p className="mt-1.5 text-[13.5px] text-white/60">
                      {EDUCATION.location}
                    </p>
                  </div>
                </div>

                <div className="mt-4 border-t border-white/10 pt-4">
                  <p className="font-heading text-sm font-semibold tracking-tight text-blue-100/90">
                    Relevant Coursework
                  </p>
                  <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 text-sm text-white/85 sm:grid-cols-2">
                    {EDUCATION.coursework.map((course) => (
                      <li key={course} className="flex items-start gap-2">
                        <span aria-hidden="true" className="text-blue-300/60">
                          –
                        </span>
                        <span>{course}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {plate.key === "contact" && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="font-heading text-sm font-semibold tracking-tight text-blue-100/90">
                  Contact Details
                </p>
                <div className="mt-4 flex flex-col gap-3 text-[15px] text-white/85">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <a
                      href={PROFILE.emailHref}
                      className="inline-flex items-center gap-2.5 rounded-sm transition-colors hover:text-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60"
                    >
                      <Mail
                        className="h-4 w-4 text-blue-200/85"
                        strokeWidth={1.5}
                      />
                      <span className="break-all">{PROFILE.email}</span>
                    </a>
                    <CopyEmailButton
                      email={PROFILE.email}
                      className="rounded-md border border-white/12 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-white/80 hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
                    />
                  </div>
                  <a
                    href={PROFILE.phoneHref}
                    className="inline-flex items-center gap-2.5 rounded-sm transition-colors hover:text-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60"
                  >
                    <Phone
                      className="h-4 w-4 text-blue-200/85"
                      strokeWidth={1.5}
                    />
                    <span>{PROFILE.phone}</span>
                  </a>
                  <div className="inline-flex items-center gap-2.5 text-white/80">
                    <MapPin
                      className="h-4 w-4 text-blue-200/85"
                      strokeWidth={1.5}
                    />
                    <span>{PROFILE.location}</span>
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-5 border-t border-white/10 pt-4 text-sm text-blue-200/85">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                  >
                    <span>LinkedIn</span>
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                  >
                    <span>GitHub</span>
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </a>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/5 p-5">
                <div>
                  <p className="font-heading text-sm font-semibold tracking-tight text-blue-100/90">
                    Availability & References
                  </p>
                  <p className="mt-4 text-[15px] leading-relaxed text-white/85">
                    {PROFILE.availability}
                  </p>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-white/65">
                    Focused on type-safe full-stack web apps, mobile
                    experiences, and production AI pipelines.
                  </p>
                </div>

                <div className="mt-5 border-t border-white/10 pt-4">
                  <p className="text-[13.5px] text-white/75">
                    References: {PROFILE.references}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3">
          <span className="text-[13px] text-white/65">
            {plate.label}
          </span>
          <span className="text-[13px] tabular-nums text-white/65">
            {index + 1} of {PLATES.length}
          </span>
        </div>
      </motion.div>

      {/* Side Box Preview */}
      <motion.div
        style={{ opacity: previewOpacity, display: previewDisplay }}
        className="pointer-events-none absolute inset-0 z-10 h-full w-full flex-col justify-between gap-3 p-5"
      >
        <div className="flex items-center justify-between gap-2">
          <p className="font-heading text-[13px] font-semibold tracking-tight text-blue-100/90">
            {plate.label}
          </p>
          {(rel === 1 || rel === 4) && (
            <span className="text-xs font-medium text-white/50">
              {rel === 1 ? "Next →" : "← Back"}
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col justify-between rounded-2xl bg-white/5 p-3.5">
          {plate.key === "profile" && (
            <>
              <div>
                <p className="text-[15px] font-medium text-white">{PROFILE.name}</p>
                <p className="mt-1 text-[13px] text-blue-200/75">{PROFILE.role}</p>
              </div>
              <p className="text-xs leading-relaxed text-white/65">
                Type-safe web, mobile & AI product engineering.
              </p>
            </>
          )}

          {plate.key === "projects" && (
            <>
              <div>
                <p className="text-[15px] font-medium text-white">
                  {PROJECTS.length} Projects
                </p>
                <p className="mt-1 text-[13px] text-white/75">
                  Sonance · Forensics AR
                </p>
                <p className="mt-0.5 text-[13px] text-white/60">
                  Food Nutrition AI · FlyBot
                </p>
              </div>
              <p className="text-xs text-blue-200/75">
                Select to inspect →
              </p>
            </>
          )}

          {plate.key === "skills" && (
            <>
              <div className="grid grid-cols-2 gap-1.5">
                <div className="rounded-xl bg-white/5 p-2">
                  <p className="whitespace-nowrap text-[11px] font-medium text-white">
                    Full-Stack
                  </p>
                  <p className="whitespace-nowrap text-[10px] text-blue-200/75">
                    Next · Node
                  </p>
                </div>
                <div className="rounded-xl bg-white/5 p-2">
                  <p className="whitespace-nowrap text-[11px] font-medium text-white">
                    Mobile
                  </p>
                  <p className="whitespace-nowrap text-[10px] text-blue-200/75">
                    RN · Swift
                  </p>
                </div>
                <div className="rounded-xl bg-white/5 p-2">
                  <p className="whitespace-nowrap text-[11px] font-medium text-white">
                    AI / ML
                  </p>
                  <p className="whitespace-nowrap text-[10px] text-blue-200/75">
                    PyTorch · HF
                  </p>
                </div>
                <div className="rounded-xl bg-white/5 p-2">
                  <p className="whitespace-nowrap text-[11px] font-medium text-white">
                    IoT & 3D
                  </p>
                  <p className="whitespace-nowrap text-[10px] text-blue-200/75">
                    ESP32 · 3D
                  </p>
                </div>
              </div>
              <p className="text-[11px] text-white/55">
                7 technical & creative groups
              </p>
            </>
          )}

          {plate.key === "education" && (
            <>
              <div>
                <p className="text-[15px] font-medium text-white">
                  BSc (Hons) Computing
                </p>
                <p className="mt-1.5 text-[13px] text-white/75">
                  {EDUCATION.institution}
                </p>
                <p className="mt-0.5 text-xs text-white/60">
                  London Metropolitan University
                </p>
              </div>
              <p className="text-xs text-blue-200/75">
                {EDUCATION.location} · {EDUCATION.timeline}
              </p>
            </>
          )}

          {plate.key === "contact" && (
            <>
              <div className="flex flex-col gap-1">
                <p className="break-all text-[13px] font-medium text-white/85">
                  {PROFILE.email}
                </p>
                <p className="text-[13px] text-white/70">{PROFILE.phone}</p>
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-xs text-blue-200/75">
                  {PROFILE.location}
                </p>
                <p className="text-xs text-white/55">LinkedIn · GitHub</p>
              </div>
            </>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

function ExperienceView({
  viewport,
  isPortraitMobile,
  stageScale,
}: {
  viewport: { w: number; h: number };
  isPortraitMobile: boolean;
  stageScale: number;
}) {
  const [mounted, setMounted] = useState(false);
  const [inCarousel, setInCarousel] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const containerRef = useRef<HTMLDivElement>(null);
  const vpW = useMotionValue(REF_W);
  const vpH = useMotionValue(REF_H);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (isPortraitMobile) {
      vpW.set(viewport.w);
      vpH.set(viewport.h);
    } else {
      vpW.set(REF_W);
      vpH.set(REF_H);
    }
  }, [isPortraitMobile, viewport.w, viewport.h, vpW, vpH]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    damping: 24,
    stiffness: 120,
    mass: 0.45,
  });

  const sphereY = useTransform(smoothProgress, [0, 1], ["0vh", "50vh"], {
    clamp: true,
  });
  const sphereScale = useTransform(smoothProgress, [0, 1], [1, 1.02], {
    clamp: true,
  });

  const heroOpacity = useTransform(smoothProgress, [0, 0.65], [1, 0], {
    clamp: true,
  });
  const heroY = useTransform(smoothProgress, [0, 0.75], ["0px", "-48px"], {
    clamp: true,
  });

  const stageY = useTransform(smoothProgress, [0, 1], ["100vh", "0vh"], {
    clamp: true,
  });
  const stageFade = useTransform(smoothProgress, [0.15, 0.85], [0, 1], {
    clamp: true,
  });

  const targetCarouselPos = useMotionValue(0);
  const carouselPos = useSpring(targetCarouselPos, {
    stiffness: 135,
    damping: 24,
    mass: 0.65,
  });

  useMotionValueEvent(smoothProgress, "change", (v) => {
    const next = v >= 0.45;
    setInCarousel((prev) => (prev === next ? prev : next));
  });

  const selectPlate = useCallback(
    (nextIndex: number) => {
      setActiveIndex(nextIndex);
      const current = targetCarouselPos.get();
      const currentMod =
        ((Math.round(current) % PLATES.length) + PLATES.length) %
        PLATES.length;
      let delta = (nextIndex - currentMod + PLATES.length) % PLATES.length;
      if (delta > Math.floor(PLATES.length / 2)) {
        delta -= PLATES.length;
      }
      targetCarouselPos.set(current + delta);
    },
    [targetCarouselPos]
  );

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const scrollToCarousel = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    window.scrollTo({
      top: el.scrollHeight - window.innerHeight,
      behavior: "smooth",
    });
  }, []);

  return (
    <main
      ref={containerRef}
      className="relative h-[200vh] w-full overflow-x-clip bg-[#020617] font-sans text-white"
    >
      {/* Background Grid */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(to right, #1e293b 1px, transparent 1px),
            linear-gradient(to bottom, #1e293b 1px, transparent 1px)
          `,
          backgroundSize: isPortraitMobile
            ? "80px 80px"
            : `${Math.max(24, Math.round(80 * stageScale))}px ${Math.max(24, Math.round(80 * stageScale))}px`,
        }}
      />

      {/* Only render glows after client mount */}
      {mounted && (
        <div className="pointer-events-none">
          {/* Top Light Beam */}
          <div className="pointer-events-none fixed inset-x-0 top-0 z-10 flex justify-center">
            <div
              className="relative flex justify-center"
              style={
                isPortraitMobile
                  ? undefined
                  : {
                      transform: `scale(${stageScale})`,
                      transformOrigin: "top center",
                    }
              }
            >
              <div
                className="h-[800px] w-[300px] opacity-40 blur-[80px]"
                style={{
                  background: "linear-gradient(to bottom, #3b82f6, transparent)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 h-[560px] w-[240px] opacity-15 mix-blend-screen"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(191,219,254,0.75) 1px, transparent 1.2px), radial-gradient(rgba(255,255,255,0.45) 1px, transparent 1.2px)",
                  backgroundSize: "53px 67px, 79px 71px",
                  backgroundPosition: "11px 19px, 37px 41px",
                  maskImage:
                    "radial-gradient(ellipse at top, rgba(0,0,0,0.9) 0%, transparent 72%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse at top, rgba(0,0,0,0.9) 0%, transparent 72%)",
                }}
              />
            </div>
          </div>

          {/* Bottom Glow / Planet Effect */}
          <motion.div
            style={{
              y: sphereY,
              scale: sphereScale,
            }}
            className="pointer-events-none fixed inset-x-0 top-0 z-10 h-screen origin-bottom"
          >
            <div
              className="absolute inset-x-0 bottom-0 h-[980px]"
              style={
                isPortraitMobile
                  ? undefined
                  : {
                      transform: `scale(${stageScale})`,
                      transformOrigin: "bottom center",
                    }
              }
            >
              <div className="absolute -bottom-[950px] left-1/2 z-10 h-[1400px] w-[1400px] -translate-x-1/2 rounded-full opacity-80 blur-[100px]">
                <div
                  className="h-full w-full rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle, #3b82f6 0%, #1d4ed8 50%, transparent 80%)",
                  }}
                />
              </div>
              {/* Massive Ambient Glow */}
              <div className="absolute -bottom-[1000px] left-1/2 z-15 h-[1400px] w-[1400px] -translate-x-1/2 rounded-full border-t-[150px] border-blue-600/20 blur-[80px]" />
              {/* Outer Atmospheric Glow */}
              <div className="absolute -bottom-[925px] left-1/2 z-16 h-[1250px] w-[1250px] -translate-x-1/2 rounded-full border-t-[75px] border-blue-500/40 blur-[30px]" />
              {/* The Thick Bright Band (Main Edge) */}
              <div className="absolute -bottom-[885px] left-1/2 z-20 h-[1170px] w-[1170px] -translate-x-1/2 rounded-full border-t-[35px] border-sky-400/80 blur-[4px]" />
              {/* Inner Bright Core of the Band */}
              <div className="absolute -bottom-[870px] left-1/2 z-21 h-[1140px] w-[1140px] -translate-x-1/2 rounded-full border-t-[20px] border-blue-200/90 blur-[2px]" />
              {/* Sharp Inner Edge */}
              <div className="absolute -bottom-[850px] left-1/2 z-22 h-[1100px] w-[1100px] -translate-x-1/2 rounded-full border-t-[2px] border-white/70" />
            </div>
          </motion.div>
        </div>
      )}

      {/* Hero Content */}
      <motion.div
        style={{ opacity: heroOpacity, y: heroY }}
        className={`fixed inset-0 z-30 flex flex-col items-center justify-center px-6 will-change-transform ${
          inCarousel ? "pointer-events-none" : "pointer-events-auto"
        }`}
      >
        <div
          className={`fixed top-0 left-0 text-2xl font-bold tracking-tighter text-white/20 ${
            isPortraitMobile ? "pt-16 pl-6" : "pt-8 pl-12"
          }`}
          style={
            isPortraitMobile
              ? undefined
              : {
                  transform: `scale(${stageScale})`,
                  transformOrigin: "top left",
                }
          }
        >
          girish
        </div>

        <div
          style={
            isPortraitMobile
              ? undefined
              : {
                  transform: `scale(${stageScale})`,
                  transformOrigin: "center center",
                }
          }
        >
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center text-center"
          >
            <h1
              className={`font-heading font-semibold tracking-tight whitespace-nowrap ${
                isPortraitMobile ? "text-5xl" : "text-8xl"
              }`}
              style={{
                background:
                  "linear-gradient(to bottom, #ffffff 0%, #93c5fd 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {PROFILE.name}
            </h1>

            <p
              className={`mt-4 tracking-wide text-blue-100/85 ${
                isPortraitMobile ? "text-base" : "text-lg"
              }`}
            >
              {PROFILE.role}
            </p>

            <p
              className={`mt-3 leading-relaxed text-white/75 ${
                isPortraitMobile
                  ? "max-w-[90vw] px-2 text-xs"
                  : "whitespace-nowrap text-[15px]"
              }`}
            >
              {PROFILE.positioning}
            </p>

            <div
              className={`mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-white/70 ${
                isPortraitMobile ? "text-xs" : "text-sm whitespace-nowrap"
              }`}
            >
              <span className="inline-flex items-center gap-1.5">
                <a
                  href={PROFILE.emailHref}
                  className="rounded-sm transition-colors hover:text-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60"
                >
                  {PROFILE.email}
                </a>
                <CopyEmailButton
                  email={PROFILE.email}
                  compact
                  className="rounded-sm p-0.5 text-white/55 hover:text-blue-200"
                />
              </span>
              <span aria-hidden="true" className="text-white/25">
                •
              </span>
              <a
                href={PROFILE.phoneHref}
                className="rounded-sm transition-colors hover:text-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60"
              >
                {PROFILE.phone}
              </a>
              <span aria-hidden="true" className="text-white/25">
                •
              </span>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-sm transition-colors hover:text-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60"
              >
                GitHub
              </a>
              <span aria-hidden="true" className="text-white/25">
                •
              </span>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-sm transition-colors hover:text-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60"
              >
                LinkedIn
              </a>
            </div>
          </motion.div>
        </div>

        <button
          type="button"
          aria-label="Continue to profile"
          onClick={scrollToCarousel}
          className="group absolute bottom-0 left-1/2 flex -translate-x-1/2 cursor-pointer flex-col items-center pb-9 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60"
        >
          <span
            className="flex flex-col items-center"
            style={
              isPortraitMobile
                ? undefined
                : {
                    transform: `scale(${stageScale})`,
                    transformOrigin: "bottom center",
                  }
            }
          >
            <span className="relative h-10 w-px overflow-hidden bg-white/20 transition-colors group-hover:bg-white/35">
              {prefersReducedMotion ? (
                <span className="block h-full w-px bg-gradient-to-b from-transparent via-blue-200/80 to-transparent" />
              ) : (
                <motion.span
                  animate={{ y: ["-100%", "260%"] }}
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="block h-4 w-px bg-gradient-to-b from-transparent via-blue-200/80 to-transparent"
                />
              )}
            </span>
          </span>
        </button>
      </motion.div>

      {/* Subtle Grain Overlay (CSS only, zero external fetches) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 opacity-[0.03]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, rgba(255,255,255,0.25) 0px, rgba(255,255,255,0.25) 1px, transparent 1px, transparent 4px)",
        }}
      />

      {/* 5-Plate Orbital Glass Carousel Stage */}
      <motion.div
        style={{ y: stageY, visibility: mounted ? "visible" : "hidden" }}
        className="pointer-events-none fixed inset-0 z-[25] flex items-center justify-center will-change-transform"
      >
        <div
          className="relative flex shrink-0 items-center justify-center"
          style={
            isPortraitMobile
              ? { width: viewport.w, height: viewport.h }
              : {
                  width: REF_W,
                  height: REF_H,
                  transform: `scale(${stageScale})`,
                  transformOrigin: "center center",
                }
          }
        >
          {PLATES.map((plate, index) => (
            <OrbitalPlate
              key={plate.key}
              plate={plate}
              index={index}
              activeIndex={activeIndex}
              inCarousel={inCarousel}
              isPortraitMobile={isPortraitMobile}
              carouselPos={carouselPos}
              stageFade={stageFade}
              vpW={vpW}
              vpH={vpH}
              onSelectPlate={selectPlate}
              onScrollToTop={scrollToTop}
            />
          ))}
        </div>
      </motion.div>
    </main>
  );
}

function RecruiterView() {
  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#020617] font-sans text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-md focus:border focus:border-blue-300/40 focus:bg-[#0d152a] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      {/* Subtle Static Background Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.12]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #1e293b 1px, transparent 1px),
            linear-gradient(to bottom, #1e293b 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      <main
        id="main-content"
        className="relative z-10 mx-auto max-w-5xl px-5 pt-24 pb-20 sm:px-8 sm:pt-24"
      >
        {/* Compact Brand & Section Jump Navigation */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
          <span className="text-xl font-bold tracking-tighter text-white/30">
            girish
          </span>

          <nav
            aria-label="Section navigation"
            className="flex flex-wrap items-center gap-5 text-xs font-medium text-white/60"
          >
            <a
              href="#skills"
              className="cursor-pointer rounded-sm transition-colors hover:text-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60"
            >
              Skills
            </a>
            <a
              href="#projects"
              className="cursor-pointer rounded-sm transition-colors hover:text-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60"
            >
              Projects
            </a>
            <a
              href="#education"
              className="cursor-pointer rounded-sm transition-colors hover:text-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60"
            >
              Education
            </a>
            <a
              href="#contact"
              className="cursor-pointer rounded-sm transition-colors hover:text-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60"
            >
              Contact
            </a>
          </nav>
        </header>

        {/* Overview & Executive Summary */}
        <section id="overview" className="mt-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1
                className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl"
                style={{
                  background:
                    "linear-gradient(to bottom, #ffffff 0%, #93c5fd 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {PROFILE.name}
              </h1>
              <p className="mt-2 text-base text-blue-100/75">{PROFILE.role}</p>
              <p className="mt-1 text-sm text-white/50">{PROFILE.location}</p>
            </div>

            <span className="inline-flex items-center gap-2 text-[13px] text-blue-100/85">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rounded-[2px] bg-sky-400/90"
              />
              <span>{PROFILE.availability}</span>
            </span>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
            <a
              href={CV_PDF_HREF}
              download={CV_PDF_FILENAME}
              className="inline-flex items-center gap-2 rounded-lg border border-blue-300/30 bg-blue-500/15 px-4 py-2 text-[13px] font-medium text-white transition-colors hover:border-blue-300/50 hover:bg-blue-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>Download CV (PDF)</span>
            </a>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-white/80">
              <span className="inline-flex items-center gap-1.5">
                <a
                  href={PROFILE.emailHref}
                  className="inline-flex items-center gap-1.5 rounded-sm transition-colors hover:text-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60"
                >
                  <Mail className="h-3.5 w-3.5 text-blue-200/85" strokeWidth={1.5} />
                  <span>{PROFILE.email}</span>
                </a>
                <CopyEmailButton
                  email={PROFILE.email}
                  compact
                  className="ml-0.5 rounded-sm p-0.5 text-white/60 hover:text-blue-200"
                />
              </span>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <a
                href={PROFILE.phoneHref}
                className="inline-flex items-center gap-1.5 rounded-sm transition-colors hover:text-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60"
              >
                <Phone className="h-3.5 w-3.5 text-blue-200/80" strokeWidth={1.5} />
                <span>{PROFILE.phone}</span>
              </a>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-sm transition-colors hover:text-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60"
              >
                <span>LinkedIn</span>
                <ExternalLink className="h-3 w-3" strokeWidth={1.5} />
              </a>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-sm transition-colors hover:text-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60"
              >
                <span>GitHub</span>
                <ExternalLink className="h-3 w-3" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-6">
            <h2 className="font-heading text-sm font-semibold tracking-tight text-blue-100/90">
              Profile
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-white/85">
              {PROFILE.summary}
            </p>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="mt-12 scroll-mt-24">
          <h2 className="font-heading text-lg font-semibold tracking-tight text-white">
            Skills
          </h2>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TECHNICAL_SKILLS.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"
              >
                <h3 className="font-heading text-sm font-semibold tracking-tight text-blue-100/90">
                  {group.category}
                </h3>
                <InlineList
                  items={group.items}
                  className="mt-2.5 text-sm leading-relaxed text-white/85"
                />
              </div>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <h3 className="font-heading text-sm font-semibold tracking-tight text-blue-100/90">
                Additional &amp; Creative
              </h3>
              <div className="mt-3 flex flex-col gap-2 text-sm">
                {ADDITIONAL_CREATIVE.map((item) => (
                  <div key={item.label} className="flex justify-between gap-3">
                    <span className="text-white/60">{item.label}</span>
                    <span className="text-right text-blue-100/90">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <h3 className="font-heading text-sm font-semibold tracking-tight text-blue-100/90">
                Soft Skills
              </h3>
              <InlineList
                items={SOFT_SKILLS}
                className="mt-2.5 text-sm leading-relaxed text-white/85"
              />
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="mt-12 scroll-mt-24">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-heading text-lg font-semibold tracking-tight text-white">
              Projects
            </h2>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-blue-200/85 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60"
            >
              <span>GitHub Profile</span>
              <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
            </a>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {PROJECTS.map((project) => (
              <article
                key={project.title}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-heading text-base font-semibold tracking-tight text-white">
                        {project.title}
                      </h3>
                      {project.subtitle && (
                        <p className="mt-0.5 text-[13px] text-blue-200/75">
                          {project.subtitle}
                        </p>
                      )}
                    </div>
                    {project.status && (
                      <ProjectStatus status={project.status} />
                    )}
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/85">
                    {project.description}
                  </p>
                  <p className="mt-2 text-[13px] leading-relaxed text-blue-100/75">
                    {project.architecture}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
                  <InlineList
                    items={project.stack}
                    className="text-[13px] leading-relaxed text-white/65"
                  />
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 rounded-sm text-xs font-medium text-blue-200 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60"
                    >
                      <span>Source</span>
                      <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.6} />
                    </a>
                  ) : project.repoNote ? (
                    <span className="shrink-0 text-xs text-white/50">
                      {project.repoNote}
                    </span>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Education */}
        <section id="education" className="mt-12 scroll-mt-24">
          <h2 className="font-heading text-lg font-semibold tracking-tight text-white">
            Education
          </h2>

          <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.04] p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="font-heading text-base font-semibold tracking-tight text-white sm:text-lg">
                  {EDUCATION.degree}
                </h3>
                <p className="mt-1 text-[15px] text-white/85">
                  {EDUCATION.institution}
                </p>
                <p className="mt-0.5 text-[13px] text-white/60">
                  {EDUCATION.partnership}
                </p>
              </div>
              <div className="sm:text-right">
                <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-blue-200/90">
                  <GraduationCap className="h-4 w-4" strokeWidth={1.5} />
                  {EDUCATION.timeline}
                </span>
                <p className="mt-1.5 text-[13px] text-white/60">
                  {EDUCATION.location}
                </p>
              </div>
            </div>

            <div className="mt-5 border-t border-white/10 pt-4">
              <p className="font-heading text-sm font-semibold tracking-tight text-blue-100/90">
                Relevant Coursework
              </p>
              <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 text-sm text-white/85 sm:grid-cols-2">
                {EDUCATION.coursework.map((course) => (
                  <li key={course} className="flex items-start gap-2">
                    <span aria-hidden="true" className="text-blue-300/60">
                      –
                    </span>
                    <span>{course}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Contact & Resume */}
        <section id="contact" className="mt-12 scroll-mt-24">
          <h2 className="font-heading text-lg font-semibold tracking-tight text-white">
            Contact &amp; Resume
          </h2>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <h3 className="font-heading text-sm font-semibold tracking-tight text-blue-100/90">
                Direct Contact
              </h3>
              <div className="mt-4 flex flex-col gap-3 text-[15px] text-white/85">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={PROFILE.emailHref}
                    className="inline-flex items-center gap-2.5 rounded-sm transition-colors hover:text-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60"
                  >
                    <Mail
                      className="h-4 w-4 text-blue-200/85"
                      strokeWidth={1.5}
                    />
                    <span className="break-all">{PROFILE.email}</span>
                  </a>
                  <CopyEmailButton
                    email={PROFILE.email}
                    className="rounded-md border border-white/12 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-white/80 hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
                  />
                </div>
                <a
                  href={PROFILE.phoneHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60"
                >
                  <Phone
                    className="h-4 w-4 text-blue-200/80"
                    strokeWidth={1.5}
                  />
                  <span>{PROFILE.phone}</span>
                </a>
                <div className="inline-flex items-center gap-2.5 text-white/80">
                  <MapPin
                    className="h-4 w-4 text-blue-200/80"
                    strokeWidth={1.5}
                  />
                  <span>{PROFILE.location}</span>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-5 border-t border-white/10 pt-4 text-sm text-blue-200/85">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60"
                >
                  <span>GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
                </a>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <div>
                <h3 className="font-heading text-sm font-semibold tracking-tight text-blue-100/90">
                  Availability &amp; Resume
                </h3>
                <p className="mt-4 text-[15px] leading-relaxed text-white/85">
                  {PROFILE.availability}
                </p>
                <p className="mt-2 text-sm text-white/60">
                  References: {PROFILE.references}
                </p>
              </div>

              <div className="mt-5 border-t border-white/10 pt-4">
                <a
                  href={CV_PDF_HREF}
                  download={CV_PDF_FILENAME}
                  className="inline-flex items-center gap-2 rounded-lg border border-blue-300/30 bg-blue-500/15 px-4 py-2 text-[13px] font-medium text-white transition-colors hover:border-blue-300/50 hover:bg-blue-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60"
                >
                  <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Download Resume (PDF)</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <footer className="mt-14 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 text-[13px] text-white/60">
          <span>
            {PROFILE.name}
            <span aria-hidden="true" className="mx-1.5 text-white/25">
              ·
            </span>
            {PROFILE.role}
          </span>
          <span>{PROFILE.location}</span>
        </footer>
      </main>
    </div>
  );
}

export default function Page() {
  const [viewMode, setViewMode] = useState<ViewMode>("experience");
  const [viewport, setViewport] = useState({ w: REF_W, h: REF_H });

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(VIEW_MODE_STORAGE_KEY);
      if (saved === "recruiter" || saved === "experience") {
        setViewMode(saved);
      }
    } catch {
      // Ignore storage access errors in restricted browser contexts.
    }
  }, []);

  useEffect(() => {
    const updateViewport = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    };
    updateViewport();
    window.addEventListener("resize", updateViewport);
    const vv = window.visualViewport;
    vv?.addEventListener("resize", updateViewport);
    return () => {
      window.removeEventListener("resize", updateViewport);
      vv?.removeEventListener("resize", updateViewport);
    };
  }, []);

  const isPortraitMobile = viewport.w < 900 && viewport.h > viewport.w;
  const stageScale = isPortraitMobile
    ? 1
    : Math.min(viewport.w / REF_W, viewport.h / REF_H);

  const handleModeChange = (mode: ViewMode) => {
    if (mode === viewMode) return;
    setViewMode(mode);
    try {
      window.localStorage.setItem(VIEW_MODE_STORAGE_KEY, mode);
    } catch {
      // Ignore storage access errors in restricted browser contexts.
    }
    window.scrollTo(0, 0);
  };

  const scaleControls = viewMode === "experience" && !isPortraitMobile;

  return (
    <>
      <div
        className={
          scaleControls
            ? "fixed top-0 right-0 z-[60] flex items-center justify-end gap-2.5 pt-7 pr-10"
            : "fixed top-4 inset-x-4 z-[60] flex flex-wrap items-center justify-between gap-2 sm:inset-x-auto sm:top-6 sm:right-8 sm:justify-end"
        }
        style={
          scaleControls
            ? {
                transform: `scale(${stageScale})`,
                transformOrigin: "top right",
              }
            : undefined
        }
      >
        <div
          role="group"
          aria-label="View mode"
          className="inline-flex items-center rounded-lg border border-white/10 bg-[#070d1e]/85 p-1 backdrop-blur-xl"
        >
          <button
            type="button"
            aria-pressed={viewMode === "experience"}
            onClick={() => handleModeChange("experience")}
            className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60 ${
              viewMode === "experience"
                ? "bg-white/12 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                : "text-white/70 hover:text-white"
            }`}
          >
            Experience
          </button>
          <button
            type="button"
            aria-pressed={viewMode === "recruiter"}
            onClick={() => handleModeChange("recruiter")}
            className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60 ${
              viewMode === "recruiter"
                ? "bg-white/12 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                : "text-white/70 hover:text-white"
            }`}
          >
            Recruiter View
          </button>
        </div>

        <a
          href={CV_PDF_HREF}
          download={CV_PDF_FILENAME}
          className="inline-flex items-center gap-1.5 rounded-lg border border-blue-300/25 bg-blue-500/15 px-3.5 py-2 text-xs font-medium text-blue-100 backdrop-blur-xl transition-colors duration-150 hover:border-blue-300/45 hover:bg-blue-500/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60"
        >
          <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
          <span>Download CV</span>
        </a>
      </div>

      {viewMode === "experience" ? (
        <ExperienceView
          viewport={viewport}
          isPortraitMobile={isPortraitMobile}
          stageScale={stageScale}
        />
      ) : (
        <RecruiterView />
      )}
    </>
  );
}
