"use client";

import {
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
  status?: string;
  description: string;
  stack: string[];
  linkPending?: boolean;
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
  location: "Dulari, Itahari",
  phone: "+977-9763500156",
  phoneHref: "tel:+9779763500156",
  email: "business.gs312@gmail.com",
  emailHref: "mailto:business.gs312@gmail.com",
  linkedin: "https://www.linkedin.com/in/girish-sharma-502a0b33a",
  github: "https://github.com/Har-Ness-0",
  availability: "Open to internships, freelance work, and collaboration.",
  summary:
    "Full-stack developer building type-safe web and cross-platform mobile applications, with a focus on integrating AI into real products. Experienced across the whole stack—designing relational and NoSQL data models, building APIs in Node.js and FastAPI, and shipping interfaces in React, Next.js, and React Native (dropping into native Swift when needed). Skilled at turning PyTorch and Hugging Face models and AI APIs into production features served through clean backend endpoints. Open to internships, freelance work, and collaboration.",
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
    title: "Sonance — AI Text-to-Speech & Voice Cloning Platform",
    description:
      "Built an AI text-to-speech platform with custom voice cloning that allows users to generate natural speech, create custom voices from audio recordings, and manage generation history.",
    stack: [
      "Next.js",
      "TypeScript",
      "tRPC",
      "Clerk",
      "Cloudflare R2",
      "Chatterbox TTS",
    ],
  },
  {
    title: "Forensics AR — 3D Room Scanning & Reconstruction App",
    status: "In Progress",
    description:
      "Developing a cross-platform mobile application that scans physical rooms and rebuilds them as measured 3D models; the Expo/Swift app captures frames, a FastAPI backend reconstructs the mesh with Open3D, and Three.js renders the result.",
    stack: ["Expo", "React Native", "Swift", "FastAPI", "Open3D", "Three.js"],
  },
  {
    title: "Food to Nutrition AI Pipeline",
    status: "In Development",
    description:
      "Building an AI pipeline that estimates the nutritional value of a meal from a photo or video, combining image segmentation and depth estimation to measure portions and match items against USDA FoodData Central.",
    stack: ["Python", "PyTorch", "Hugging Face", "FastAPI"],
  },
  {
    title: "FlyBot — Cloud-Controlled Autonomous ESP32 Robot",
    status: "In Progress",
    description:
      "Developing an ESP32 robot controlled by a cloud-hosted neural network, streaming sensor data over MQTT to an Azure service that sends real-time motor commands back to the hardware.",
    stack: ["ESP32", "C++", "MQTT", "Azure", "Python"],
  },
  {
    title: "Thinkboard Full-Stack Web Application",
    status: "04/24 – 05/24",
    description:
      "A simple full-stack website that uses REST API, React, and Tailwind with features like rate-limiting and industry-standard code format with .env implementation.",
    stack: ["React", "Tailwind CSS", "REST API"],
    linkPending: true,
  },
  {
    title: "Landing Page [Wine Shop]",
    description:
      "Backend part of the code is almost fully complete; live link includes static landing page only. Full project file drive link with backend included.",
    stack: ["React.js", "Node.js", "Express", "MongoDB"],
    linkPending: true,
  },
];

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
      className={`absolute flex flex-col overflow-hidden rounded-[2rem] border border-white/10 shadow-[0_0_60px_rgba(0,0,0,0.45)] backdrop-blur-md ${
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
        className={`absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 flex-col px-6 py-6 sm:px-8 sm:py-7 ${
          isActive ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <h2 className="text-lg font-medium tracking-tight text-white">
              {PROFILE.name}
            </h2>
            <p className="text-xs text-blue-200/60">{PROFILE.role}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {PLATES.map((tab, tabIndex) => {
              const tabActive = tabIndex === activeIndex;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectPlate(tabIndex);
                  }}
                  className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    tabActive
                      ? "border-white/20 bg-white/15 text-white"
                      : "border-white/10 bg-white/5 text-white/60 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onScrollToTop();
              }}
              className="cursor-pointer rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/50 transition-colors hover:bg-white/10 hover:text-white"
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
            <div className="flex flex-col gap-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-[11px] font-medium uppercase tracking-widest text-blue-200/70">
                  Profile
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  {PROFILE.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-widest text-blue-200/70">
                      Featured Projects
                    </p>
                    <div className="mt-3 flex flex-col gap-2.5">
                      {PROJECTS.slice(0, 4).map((project) => (
                        <div
                          key={project.title}
                          className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-xs font-medium text-white">
                              {project.title}
                            </span>
                            {project.status && (
                              <span className="shrink-0 rounded-full border border-blue-300/20 bg-blue-400/10 px-2 py-0.5 text-[10px] text-blue-200">
                                {project.status}
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-[11px] text-white/55">
                            {project.stack.join(" · ")}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectPlate(1)}
                    className="mt-3 cursor-pointer self-start text-xs font-medium text-blue-200/80 transition-colors hover:text-blue-100"
                  >
                    View all {PROJECTS.length} projects →
                  </button>
                </div>

                <div className="flex flex-col gap-4">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-[11px] font-medium uppercase tracking-widest text-blue-200/70">
                      Education
                    </p>
                    <p className="mt-2 text-sm font-medium text-white">
                      {EDUCATION.degree}
                    </p>
                    <p className="mt-1 text-xs text-white/70">
                      {EDUCATION.institution} · {EDUCATION.partnership}
                    </p>
                    <p className="mt-1 text-[11px] text-blue-200/60">
                      {EDUCATION.location} · {EDUCATION.timeline}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[11px] font-medium uppercase tracking-widest text-blue-200/70">
                        Core Stack
                      </p>
                      <button
                        type="button"
                        onClick={() => onSelectPlate(2)}
                        className="cursor-pointer text-xs font-medium text-blue-200/80 transition-colors hover:text-blue-100"
                      >
                        All skills →
                      </button>
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {CORE_STACK.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] text-blue-100/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-[11px] font-medium uppercase tracking-widest text-blue-200/70">
                      Availability
                    </p>
                    <p className="mt-2 text-xs text-white/75">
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
                        <h3 className="text-sm font-medium text-white">
                          {project.title}
                        </h3>
                        {project.status && (
                          <span className="shrink-0 rounded-full border border-blue-300/20 bg-blue-400/10 px-2.5 py-0.5 text-[10px] text-blue-200">
                            {project.status}
                          </span>
                        )}
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-white/70">
                        {project.description}
                      </p>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-blue-100/80"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.linkPending && (
                        <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-white/45">
                          Link pending
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-xs text-white/60">
                <span>See more projects and repositories on GitHub</span>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-blue-200 transition-colors hover:text-white"
                >
                  <span>github.com/Har-Ness-0</span>
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
                </a>
              </div>
            </div>
          )}

          {plate.key === "skills" && (
            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
              {TECHNICAL_SKILLS.map((group) => (
                <div
                  key={group.category}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4"
                >
                  <p className="text-[11px] font-medium uppercase tracking-widest text-blue-200/70">
                    {group.category}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] text-blue-100/85"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-[11px] font-medium uppercase tracking-widest text-blue-200/70">
                  Additional & Creative
                </p>
                <div className="mt-2.5 flex flex-col gap-1.5 text-xs text-white/75">
                  {ADDITIONAL_CREATIVE.map((item) => (
                    <div key={item.label} className="flex justify-between gap-2">
                      <span className="text-white/55">{item.label}</span>
                      <span className="text-right text-blue-100/85">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 md:col-span-2">
                <p className="text-[11px] font-medium uppercase tracking-widest text-blue-200/70">
                  Soft Skills
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {SOFT_SKILLS.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-white/80"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {plate.key === "education" && (
            <div className="flex flex-col gap-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-widest text-blue-200/70">
                      Education
                    </p>
                    <h3 className="mt-2 text-base font-medium text-white">
                      {EDUCATION.degree}
                    </h3>
                    <p className="mt-1 text-sm text-white/75">
                      {EDUCATION.institution}
                    </p>
                    <p className="text-xs text-white/55">
                      {EDUCATION.partnership}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-300/20 bg-blue-400/10 px-3 py-1 text-[11px] text-blue-200">
                      <GraduationCap
                        className="h-3.5 w-3.5"
                        strokeWidth={1.5}
                      />
                      {EDUCATION.timeline}
                    </span>
                    <p className="mt-2 text-xs text-white/50">
                      {EDUCATION.location}
                    </p>
                  </div>
                </div>

                <div className="mt-4 border-t border-white/10 pt-4">
                  <p className="text-[11px] font-medium uppercase tracking-widest text-blue-200/70">
                    Relevant Coursework
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {EDUCATION.coursework.map((course) => (
                      <span
                        key={course}
                        className="rounded-full bg-white/10 px-3 py-1 text-xs text-blue-100/85"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {plate.key === "contact" && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-[11px] font-medium uppercase tracking-widest text-blue-200/70">
                  Contact Details
                </p>
                <div className="mt-4 flex flex-col gap-3 text-sm text-white/80">
                  <a
                    href={PROFILE.emailHref}
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-blue-200"
                  >
                    <Mail
                      className="h-4 w-4 text-blue-200/80"
                      strokeWidth={1.5}
                    />
                    <span className="break-all">{PROFILE.email}</span>
                  </a>
                  <a
                    href={PROFILE.phoneHref}
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-blue-200"
                  >
                    <Phone
                      className="h-4 w-4 text-blue-200/80"
                      strokeWidth={1.5}
                    />
                    <span>{PROFILE.phone}</span>
                  </a>
                  <div className="inline-flex items-center gap-2.5 text-white/75">
                    <MapPin
                      className="h-4 w-4 text-blue-200/80"
                      strokeWidth={1.5}
                    />
                    <span>{PROFILE.location}</span>
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-4 border-t border-white/10 pt-4 text-xs text-blue-200/80">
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
                  <p className="text-[11px] font-medium uppercase tracking-widest text-blue-200/70">
                    Availability & References
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-white/80">
                    {PROFILE.availability}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-white/60">
                    Focused on type-safe full-stack web apps, mobile
                    experiences, and production AI pipelines.
                  </p>
                </div>

                <div className="mt-5 border-t border-white/10 pt-4">
                  <p className="text-xs text-white/55">
                    References: {PROFILE.references}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3">
          <span className="text-xs text-white/40">
            {plate.label}
          </span>
          <span className="text-xs tabular-nums text-white/40">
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
          <p className="text-[11px] font-medium uppercase tracking-widest text-blue-200/70">
            {plate.label}
          </p>
          {(rel === 1 || rel === 4) && (
            <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-white/50">
              {rel === 1 ? "Next" : "Back"}
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col justify-between rounded-2xl bg-white/5 p-3.5">
          {plate.key === "profile" && (
            <>
              <div>
                <p className="text-sm font-medium text-white">{PROFILE.name}</p>
                <p className="mt-1 text-xs text-blue-200/70">{PROFILE.role}</p>
              </div>
              <p className="text-[11px] leading-relaxed text-white/65">
                Type-safe web, mobile & AI product engineering.
              </p>
            </>
          )}

          {plate.key === "projects" && (
            <>
              <div>
                <p className="text-sm font-medium text-white">
                  {PROJECTS.length} Projects
                </p>
                <p className="mt-1 text-xs text-white/70">
                  Sonance · Forensics AR
                </p>
                <p className="mt-0.5 text-xs text-white/55">
                  Food Nutrition AI · FlyBot
                </p>
              </div>
              <p className="text-[11px] text-blue-200/70">
                Select to inspect →
              </p>
            </>
          )}

          {plate.key === "skills" && (
            <>
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-xl bg-white/5 p-2.5">
                  <p className="text-[11px] font-medium text-white">
                    Full-Stack
                  </p>
                  <p className="text-[10px] text-blue-200/70">Next · Node</p>
                </div>
                <div className="rounded-xl bg-white/5 p-2.5">
                  <p className="text-[11px] font-medium text-white">Mobile</p>
                  <p className="text-[10px] text-blue-200/70">RN · Swift</p>
                </div>
                <div className="rounded-xl bg-white/5 p-2.5">
                  <p className="text-[11px] font-medium text-white">AI / ML</p>
                  <p className="text-[10px] text-blue-200/70">PyTorch · HF</p>
                </div>
                <div className="rounded-xl bg-white/5 p-2.5">
                  <p className="text-[11px] font-medium text-white">IoT & 3D</p>
                  <p className="text-[10px] text-blue-200/70">ESP32 · 3D</p>
                </div>
              </div>
              <p className="text-[10px] text-white/50">
                7 technical & creative groups
              </p>
            </>
          )}

          {plate.key === "education" && (
            <>
              <div>
                <p className="text-sm font-medium text-white">
                  BSc (Hons) Computing
                </p>
                <p className="mt-1.5 text-xs text-white/75">
                  {EDUCATION.institution}
                </p>
                <p className="mt-0.5 text-[11px] text-white/55">
                  London Metropolitan University
                </p>
              </div>
              <p className="text-[11px] text-blue-200/70">
                {EDUCATION.location} · {EDUCATION.timeline}
              </p>
            </>
          )}

          {plate.key === "contact" && (
            <>
              <div className="flex flex-col gap-1">
                <p className="break-all text-xs font-medium text-white/85">
                  {PROFILE.email}
                </p>
                <p className="text-xs text-white/70">{PROFILE.phone}</p>
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-[11px] text-blue-200/70">
                  {PROFILE.location}
                </p>
                <p className="text-[10px] text-white/50">LinkedIn · GitHub</p>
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
    <div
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
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45 }}
          className="pointer-events-none"
        >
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
              <div className="absolute top-0 h-[600px] w-[200px] overflow-hidden opacity-20 mix-blend-screen">
                <div className="h-full w-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]" />
              </div>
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
        </motion.div>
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
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="flex flex-col items-center text-center"
          >
            <h1
              className={`font-medium tracking-tight whitespace-nowrap ${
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
              className={`mt-4 tracking-wide text-blue-100/70 ${
                isPortraitMobile ? "text-base" : "text-lg"
              }`}
            >
              {PROFILE.role}
            </p>

            <div
              className={`mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-white/50 ${
                isPortraitMobile ? "text-xs" : "text-sm whitespace-nowrap"
              }`}
            >
              <a
                href={PROFILE.emailHref}
                className="transition-colors hover:text-blue-200"
              >
                {PROFILE.email}
              </a>
              <span className="text-white/20">•</span>
              <a
                href={PROFILE.phoneHref}
                className="transition-colors hover:text-blue-200"
              >
                {PROFILE.phone}
              </a>
              <span className="text-white/20">•</span>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-blue-200"
              >
                GitHub
              </a>
              <span className="text-white/20">•</span>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-blue-200"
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
          className="group absolute bottom-0 left-1/2 flex -translate-x-1/2 cursor-pointer flex-col items-center pb-9"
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
            <span className="relative h-10 w-px overflow-hidden bg-white/15 transition-colors group-hover:bg-white/25">
              <motion.span
                animate={{ y: ["-100%", "260%"] }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="block h-4 w-px bg-gradient-to-b from-transparent via-blue-200/80 to-transparent"
              />
            </span>
          </span>
        </button>
      </motion.div>

      {/* Subtle Grain Overlay */}
      <div className="pointer-events-none fixed inset-0 z-50 opacity-[0.03] mix-blend-overlay">
        <div className="h-full w-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
      </div>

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
    </div>
  );
}

function RecruiterView() {
  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#020617] font-sans text-white">
      {/* Subtle Static Background Grid */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.12]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #1e293b 1px, transparent 1px),
            linear-gradient(to bottom, #1e293b 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-5xl px-5 pt-24 pb-20 sm:px-8 sm:pt-24">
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
                className="text-4xl font-medium tracking-tight sm:text-5xl"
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

            <span className="rounded-full border border-blue-300/20 bg-blue-400/10 px-3.5 py-1.5 text-xs text-blue-200">
              {PROFILE.availability}
            </span>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs sm:text-sm">
            <a
              href={CV_PDF_HREF}
              download={CV_PDF_FILENAME}
              className="inline-flex items-center gap-2 rounded-full border border-blue-300/30 bg-blue-400/15 px-4 py-2 text-xs font-medium text-blue-100 transition-colors hover:border-blue-300/50 hover:bg-blue-400/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>Download CV (PDF)</span>
            </a>

            <a
              href={PROFILE.emailHref}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs text-white/75 transition-colors hover:border-white/20 hover:text-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60"
            >
              <Mail className="h-3.5 w-3.5 text-blue-200/80" strokeWidth={1.5} />
              <span>{PROFILE.email}</span>
            </a>

            <a
              href={PROFILE.phoneHref}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs text-white/75 transition-colors hover:border-white/20 hover:text-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60"
            >
              <Phone className="h-3.5 w-3.5 text-blue-200/80" strokeWidth={1.5} />
              <span>{PROFILE.phone}</span>
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs text-white/75 transition-colors hover:border-white/20 hover:text-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60"
            >
              <span>LinkedIn</span>
              <ExternalLink className="h-3 w-3" strokeWidth={1.5} />
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs text-white/75 transition-colors hover:border-white/20 hover:text-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60"
            >
              <span>GitHub</span>
              <ExternalLink className="h-3 w-3" strokeWidth={1.5} />
            </a>
          </div>

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-6">
            <h2 className="text-xs font-medium uppercase tracking-widest text-blue-200/75">
              Profile
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-white/80 sm:text-[15px]">
              {PROFILE.summary}
            </p>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="mt-12 scroll-mt-24">
          <h2 className="text-xs font-medium uppercase tracking-widest text-blue-200/75">
            Skills
          </h2>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TECHNICAL_SKILLS.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"
              >
                <h3 className="text-xs font-medium uppercase tracking-wider text-blue-200/70">
                  {group.category}
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-white/10 px-2.5 py-1 text-xs text-blue-100/85"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <h3 className="text-xs font-medium uppercase tracking-wider text-blue-200/70">
                Additional &amp; Creative
              </h3>
              <div className="mt-3 flex flex-col gap-2 text-xs sm:text-sm">
                {ADDITIONAL_CREATIVE.map((item) => (
                  <div key={item.label} className="flex justify-between gap-3">
                    <span className="text-white/55">{item.label}</span>
                    <span className="text-right text-blue-100/85">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <h3 className="text-xs font-medium uppercase tracking-wider text-blue-200/70">
                Soft Skills
              </h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {SOFT_SKILLS.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-white/80"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="mt-12 scroll-mt-24">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xs font-medium uppercase tracking-widest text-blue-200/75">
              Projects
            </h2>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-200/80 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60"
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
                    <h3 className="text-sm font-medium text-white sm:text-base">
                      {project.title}
                    </h3>
                    {project.status && (
                      <span className="shrink-0 rounded-full border border-blue-300/20 bg-blue-400/10 px-2.5 py-0.5 text-[11px] text-blue-200">
                        {project.status}
                      </span>
                    )}
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-white/75 sm:text-sm">
                    {project.description}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] text-blue-100/85"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.linkPending && (
                    <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] text-white/45">
                      Link pending
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Education */}
        <section id="education" className="mt-12 scroll-mt-24">
          <h2 className="text-xs font-medium uppercase tracking-widest text-blue-200/75">
            Education
          </h2>

          <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.04] p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="text-base font-medium text-white sm:text-lg">
                  {EDUCATION.degree}
                </h3>
                <p className="mt-1 text-sm text-white/80">
                  {EDUCATION.institution}
                </p>
                <p className="mt-0.5 text-xs text-white/55">
                  {EDUCATION.partnership}
                </p>
              </div>
              <div className="sm:text-right">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-300/20 bg-blue-400/10 px-3 py-1 text-xs text-blue-200">
                  <GraduationCap className="h-3.5 w-3.5" strokeWidth={1.5} />
                  {EDUCATION.timeline}
                </span>
                <p className="mt-2 text-xs text-white/55">
                  {EDUCATION.location}
                </p>
              </div>
            </div>

            <div className="mt-5 border-t border-white/10 pt-4">
              <p className="text-xs font-medium uppercase tracking-wider text-blue-200/70">
                Relevant Coursework
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {EDUCATION.coursework.map((course) => (
                  <span
                    key={course}
                    className="rounded-full bg-white/10 px-3 py-1 text-xs text-blue-100/85"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact & Resume */}
        <section id="contact" className="mt-12 scroll-mt-24">
          <h2 className="text-xs font-medium uppercase tracking-widest text-blue-200/75">
            Contact &amp; Resume
          </h2>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <h3 className="text-xs font-medium uppercase tracking-wider text-blue-200/70">
                Direct Contact
              </h3>
              <div className="mt-4 flex flex-col gap-3 text-sm text-white/80">
                <a
                  href={PROFILE.emailHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60"
                >
                  <Mail
                    className="h-4 w-4 text-blue-200/80"
                    strokeWidth={1.5}
                  />
                  <span className="break-all">{PROFILE.email}</span>
                </a>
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
                <div className="inline-flex items-center gap-2.5 text-white/75">
                  <MapPin
                    className="h-4 w-4 text-blue-200/80"
                    strokeWidth={1.5}
                  />
                  <span>{PROFILE.location}</span>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-5 border-t border-white/10 pt-4 text-xs text-blue-200/80">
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
                <h3 className="text-xs font-medium uppercase tracking-wider text-blue-200/70">
                  Availability &amp; Resume
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-white/80">
                  {PROFILE.availability}
                </p>
                <p className="mt-2 text-xs text-white/55">
                  References: {PROFILE.references}
                </p>
              </div>

              <div className="mt-5 border-t border-white/10 pt-4">
                <a
                  href={CV_PDF_HREF}
                  download={CV_PDF_FILENAME}
                  className="inline-flex items-center gap-2 rounded-full border border-blue-300/30 bg-blue-400/15 px-4 py-2 text-xs font-medium text-blue-100 transition-colors hover:border-blue-300/50 hover:bg-blue-400/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60"
                >
                  <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Download Resume (PDF)</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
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

  const isPortraitMobile = viewport.w < 640 && viewport.h > viewport.w;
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
          className="inline-flex items-center rounded-full border border-white/10 bg-[#020617]/80 p-1 backdrop-blur-xl"
        >
          <button
            type="button"
            aria-pressed={viewMode === "experience"}
            onClick={() => handleModeChange("experience")}
            className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60 ${
              viewMode === "experience"
                ? "bg-white/15 text-white"
                : "text-white/55 hover:text-white"
            }`}
          >
            Experience
          </button>
          <button
            type="button"
            aria-pressed={viewMode === "recruiter"}
            onClick={() => handleModeChange("recruiter")}
            className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60 ${
              viewMode === "recruiter"
                ? "bg-white/15 text-white"
                : "text-white/55 hover:text-white"
            }`}
          >
            Recruiter View
          </button>
        </div>

        <a
          href={CV_PDF_HREF}
          download={CV_PDF_FILENAME}
          className="inline-flex items-center gap-1.5 rounded-full border border-blue-300/25 bg-blue-400/15 px-3.5 py-2 text-xs font-medium text-blue-100 backdrop-blur-xl transition-colors duration-150 hover:border-blue-300/40 hover:bg-blue-400/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60"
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
