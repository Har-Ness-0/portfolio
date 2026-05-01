"use client";

import { Sparkles } from "lucide-react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useEffect, useState, useRef } from "react";

export default function Page() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    damping: 20,
    stiffness: 100,
    mass: 0.5,
  });

  const rectangleY = useTransform(smoothProgress, [0, 1], ["100vh", "0vh"]);
  const sphereY = useTransform(smoothProgress, [0, 1], ["0vh", "50vh"]);
  const sphereScale = useTransform(smoothProgress, [0, 1], [1, 1.02]);

  // Floating Cards System (4 ambient UI cards)
  const card1Opacity = useTransform(scrollYProgress, [0.72, 1], [0, 1], { clamp: true });
  const card1Y = useTransform(scrollYProgress, [0.72, 1], ["60px", "0px"], { clamp: true });

  const card2Opacity = useTransform(scrollYProgress, [0.78, 1], [0, 1], { clamp: true });
  const card2X = useTransform(scrollYProgress, [0.78, 1], ["-60px", "0px"], { clamp: true });

  const card3Opacity = useTransform(scrollYProgress, [0.75, 1], [0, 1], { clamp: true });
  const card3Y = useTransform(scrollYProgress, [0.75, 1], ["-60px", "0px"], { clamp: true });

  const card4Opacity = useTransform(scrollYProgress, [0.85, 1], [0, 1], { clamp: true });
  const card4X = useTransform(scrollYProgress, [0.85, 1], ["60px", "0px"], { clamp: true });

  return (
    <div ref={containerRef} className="relative min-h-screen w-full overflow-hidden bg-[#020617] font-sans text-white">
      {/* Background Grid */}
      <div
        className="absolute inset-0 z-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(to right, #1e293b 1px, transparent 1px),
            linear-gradient(to bottom, #1e293b 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />
      {/* Only render glows after client mount */}
      {mounted && (
        <>
          {" "}
          {/* Top Light Beam */}
          <div className="absolute inset-x-0 top-0 z-10 flex justify-center">
            <div
              className="h-[800px] w-[300px] opacity-40 blur-[80px]"
              style={{
                background: "linear-gradient(to bottom, #3b82f6, transparent)",
              }}
            />
            {/* Sparkle noise overlay for the beam */}
            <div className="absolute top-0 h-[600px] w-[200px] opacity-20 mix-blend-screen overflow-hidden">
              <div className="h-full w-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]" />
            </div>
          </div>
          
          {/* Bottom Glow / Planet Effect */}
          <motion.div 
            style={{ y: sphereY, scale: sphereScale }}
            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-screen origin-bottom"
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
            <div className="absolute -bottom-[850px] left-1/2 z-22 h-[1100px] w-[1100px] -translate-x-1/2 rounded-full border-t-[2px] border-white/70 " />
          </motion.div>
        </>
      )}

      {/* Content */}
      <div className="relative z-30 flex min-h-screen flex-col items-center justify-center">
        {/* Top Left Logo 
        <div className="absolute top-8 left-12 text-2xl font-bold tracking-tighter text-white/20">
          zelios
        </div>
        */}

        {/* Main Logo & Text
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex items-center gap-4"
        >
          <Sparkles
            className="h-12 w-12 text-blue-100 fill-blue-100/20"
            strokeWidth={1.5}
          />
          <h1
            className="text-7xl font-medium tracking-tight sm:text-8xl"
            style={{
              background:
                "linear-gradient(to bottom, #ffffff 0%, #93c5fd 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Aippointment
          </h1>
        </motion.div> */}

        {/* Bottom Right Logo 
        <div className="absolute bottom-8 right-12 text-sm font-medium tracking-tighter text-white/10">
          zelios
        </div>
        */}
      </div>

      {/* Subtle Grain Overlay */}
      <div className="pointer-events-none absolute inset-0 z-50 opacity-[0.03] mix-blend-overlay">
        <div className="h-full w-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
      </div>

      {/* Animated Glass Panel */}
      <motion.div
        style={{ y: rectangleY }}
        className="fixed left-1/2 top-1/2 z-[25] flex h-[800px] w-[1500px] max-w-[95vw] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-[0_0_80px_rgba(0,0,0,0.5)] backdrop-blur-2xl"
      >
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/10 to-transparent opacity-30" />
        <div className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/10" />
      </motion.div>

      {/* Floating Card 1 (Top Left, Behind) */}
      <motion.div
        style={{ opacity: card1Opacity, y: card1Y }}
        className="fixed top-[15vh] left-[5vw] z-[24] flex h-[380px] w-[280px] flex-col gap-4 overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-[0_0_40px_rgba(0,0,0,0.3)] backdrop-blur-2xl"
      >
        <div className="h-3 w-16 rounded-full bg-white/20" />
        <div className="flex-1 rounded-2xl bg-white/5" />
        <div className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/10" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-30" />
      </motion.div>

      {/* Floating Card 2 (Bottom Left, Front) */}
      <motion.div
        style={{ opacity: card2Opacity, x: card2X }}
        className="fixed bottom-[15vh] left-[8vw] z-[26] flex h-[220px] w-[180px] flex-col gap-4 overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-5 shadow-[0_0_40px_rgba(0,0,0,0.4)] backdrop-blur-2xl"
      >
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-white/10" />
          <div className="h-2 w-16 rounded-full bg-white/20" />
        </div>
        <div className="flex-1 rounded-xl bg-white/5" />
        <div className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/10" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-30" />
      </motion.div>

      {/* Floating Card 3 (Top Right, Behind) */}
      <motion.div
        style={{ opacity: card3Opacity, y: card3Y }}
        className="fixed top-[12vh] right-[6vw] z-[24] flex h-[280px] w-[240px] flex-col gap-4 overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-[0_0_40px_rgba(0,0,0,0.3)] backdrop-blur-2xl"
      >
        <div className="h-3 w-20 rounded-full bg-white/20" />
        <div className="mt-2 grid grid-cols-2 gap-3">
          <div className="h-16 rounded-xl bg-white/5" />
          <div className="h-16 rounded-xl bg-white/5" />
        </div>
        <div className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/10" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-bl from-white/10 to-transparent opacity-30" />
      </motion.div>

      {/* Floating Card 4 (Bottom Right, Front) */}
      <motion.div
        style={{ opacity: card4Opacity, x: card4X }}
        className="fixed bottom-[12vh] right-[5vw] z-[26] flex h-[320px] w-[260px] flex-col gap-5 overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-[0_0_40px_rgba(0,0,0,0.4)] backdrop-blur-2xl"
      >
        <div className="h-32 w-full rounded-2xl bg-white/5" />
        <div className="h-3 w-16 rounded-full bg-white/20" />
        <div className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/10" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tl from-white/10 to-transparent opacity-30" />
      </motion.div>

      {/* Scrollable Spacer to enable page scrolling */}
      <div className="pointer-events-none h-screen w-full" />
    </div>
  );
}
