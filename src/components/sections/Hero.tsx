"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, Download } from "lucide-react";
import { siteConfig } from "@/data/site";
import MagneticButton from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

/** Floating orb used as ambient background decoration */
function FloatingOrb({
  className,
  delay = 0,
}: {
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={`absolute rounded-full blur-3xl ${className}`}
      animate={{
        y: [0, -30, 0],
        x: [0, 15, 0],
        scale: [1, 1.1, 1],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        delay,
        ease: "easeInOut",
      }}
    />
  );
}

export default function Hero() {
  const portraitRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    // Animate headline words on load
    if (headlineRef.current) {
      const words = headlineRef.current.querySelectorAll(".hero-word");
      gsap.fromTo(
        words,
        { y: 80, opacity: 0, rotateX: -40 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 1,
          stagger: 0.06,
          delay: 0.4,
          ease: "power3.out",
        }
      );
    }

    // Subtle parallax on portrait
    if (portraitRef.current) {
      gsap.to(portraitRef.current, {
        y: -40,
        scrollTrigger: {
          trigger: portraitRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    }
  }, []);

  const headlineWords = siteConfig.headline.split(" ");

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden"
      aria-label="Hero"
    >
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0">
        <FloatingOrb
          className="top-1/4 -left-32 h-96 w-96 bg-accent/5"
          delay={0}
        />
        <FloatingOrb
          className="right-0 bottom-1/4 h-80 w-80 bg-accent/8"
          delay={2}
        />
        <FloatingOrb
          className="top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 bg-accent/3"
          delay={4}
        />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 pt-32 pb-20 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:pt-0">
        {/* Text Content */}
        <div className="order-2 lg:order-1">
          {/* Role badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-6 flex flex-wrap gap-2"
          >
            {siteConfig.roles.map((role, i) => (
              <span
                key={role}
                className="glass rounded-full px-3 py-1 text-xs font-medium text-text-secondary"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {role}
              </span>
            ))}
          </motion.div>

          {/* Name */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-2 font-mono text-sm tracking-widest text-accent uppercase"
          >
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="font-heading text-5xl font-bold tracking-tight text-text md:text-6xl lg:text-7xl"
          >
            {siteConfig.name.split(" ").map((word, i) => (
              <span key={i}>
                {word}
                {i === 0 && <br />}
                {i === 0 && " "}
              </span>
            ))}
          </motion.h1>

          {/* Headline with word animation */}
          <h2
            ref={headlineRef}
            className="mt-6 max-w-xl text-lg leading-relaxed text-text-secondary md:text-xl"
            style={{ perspective: "600px" }}
          >
            {headlineWords.map((word, i) => (
              <span key={i} className="hero-word inline-block mr-[0.25em]">
                {word}
              </span>
            ))}
          </h2>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <MagneticButton href="#certifications" variant="primary" size="lg">
              View Certifications
            </MagneticButton>
            <MagneticButton
              href={siteConfig.resumeUrl}
              variant="secondary"
              size="lg"
              external
            >
              <Download size={18} />
              Download Resume
            </MagneticButton>
          </motion.div>
        </div>

        {/* Portrait */}
        <motion.div
          ref={portraitRef}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 flex justify-center lg:order-2 lg:justify-end"
        >
          <div className="relative">
            {/* Glow ring */}
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-accent/20 via-transparent to-accent/10 blur-2xl" />

            {/* Profile photo */}
            <div className="glass relative h-72 w-72 overflow-hidden rounded-3xl md:h-80 md:w-80 lg:h-96 lg:w-96">
              <Image
                src={siteConfig.profileImage}
                alt={`${siteConfig.name}, professional photo`}
                fill
                priority
                sizes="(max-width: 768px) 288px, (max-width: 1024px) 320px, 384px"
                className="object-cover object-top"
              />
              {/* Accent line */}
              <div className="absolute right-0 bottom-0 left-0 z-10 h-1 bg-gradient-to-r from-transparent via-accent to-transparent" />
            </div>

            {/* Floating stat cards */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="glass absolute -top-4 -left-6 rounded-xl px-4 py-3 md:-left-10"
            >
              <p className="font-heading text-2xl font-bold text-accent">6+</p>
              <p className="text-xs text-text-secondary">Years Leadership</p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
              className="glass absolute -right-4 -bottom-4 rounded-xl px-4 py-3 md:-right-8"
            >
              <p className="font-heading text-2xl font-bold text-accent">4</p>
              <p className="text-xs text-text-secondary">Certifications</p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-text-secondary"
        >
          <span className="font-mono text-xs tracking-widest uppercase">
            Scroll
          </span>
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
