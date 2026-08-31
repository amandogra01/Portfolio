"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown } from "lucide-react";
import { siteConfig } from "@/data/site";
import { projects } from "@/data/projects";
import { certifications } from "@/data/certifications";
import MagneticButton from "@/components/ui/MagneticButton";
import AmbientBackground from "@/components/ui/AmbientBackground";

gsap.registerPlugin(ScrollTrigger);

const heroOrbs = [
  { className: "top-1/4 -left-32 h-96 w-96 bg-accent/5", delay: 0 },
  { className: "right-0 bottom-1/4 h-80 w-80 bg-accent/8", delay: 2 },
  {
    className:
      "top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 bg-accent/3",
    delay: 4,
  },
];

const heroStats = [
  `${certifications.length} Certifications`,
  `${projects.length} Projects Built`,
  "JavaScript / HTML / CSS",
];

export default function Hero() {
  const visualRef = useRef<HTMLDivElement>(null);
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
          delay: 0.2,
          ease: "power3.out",
        }
      );
    }

    // Subtle parallax on the photo
    if (visualRef.current) {
      gsap.to(visualRef.current, {
        y: -40,
        scrollTrigger: {
          trigger: visualRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    }
  }, []);

  const headlineWords = siteConfig.heroHeadline.split(" ");

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden"
      aria-label="Hero"
    >
      <AmbientBackground orbs={heroOrbs} grid />

      <div className="relative z-10 flex w-full flex-col items-center pt-32 pb-16 lg:pt-0">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            {/* Headline with word animation */}
            <motion.h1
              ref={headlineRef}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-heading text-4xl font-bold tracking-tight text-text md:text-5xl lg:text-6xl"
              style={{ perspective: "600px" }}
            >
              {headlineWords.map((word, i) => (
                <span key={i} className="hero-word mr-[0.25em] inline-block">
                  {word === "Front-End" ? (
                    <span className="text-accent">{word}</span>
                  ) : (
                    word
                  )}
                </span>
              ))}
            </motion.h1>

            {/* Value statement */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-text-secondary md:text-xl"
            >
              {siteConfig.heroValue}
            </motion.p>

            {/* Secondary line */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="mt-4 max-w-xl text-sm leading-relaxed text-text-secondary md:text-base"
            >
              {siteConfig.heroSecondary}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <MagneticButton href="#projects" variant="primary" size="lg">
                View Projects
              </MagneticButton>
              <MagneticButton href="#contact" variant="secondary" size="lg">
                Get in Touch
              </MagneticButton>
            </motion.div>
          </div>

          {/* Photo */}
          <motion.div
            ref={visualRef}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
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
            </div>
          </motion.div>
        </div>

        {/* Quick-stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="mx-auto mt-12 grid w-full max-w-3xl grid-cols-1 gap-3 px-6 sm:grid-cols-3 lg:px-8"
        >
          {heroStats.map((stat) => (
            <div
              key={stat}
              className="glass rounded-xl px-5 py-3 text-center text-sm font-medium text-text-secondary"
            >
              {stat}
            </div>
          ))}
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
