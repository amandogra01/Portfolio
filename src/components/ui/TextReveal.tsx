"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/cn";

gsap.registerPlugin(ScrollTrigger);

interface TextRevealProps {
  children: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
  splitBy?: "words" | "chars";
}

/**
 * Scroll-triggered text reveal animation using GSAP.
 * Splits text into words or characters and animates them on enter.
 */
export default function TextReveal({
  children,
  className,
  as: Tag = "h2",
  delay = 0,
  splitBy = "words",
}: TextRevealProps) {
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      container.textContent = children;
      return;
    }

    const parts =
      splitBy === "words" ? children.split(" ") : children.split("");

    container.innerHTML = parts
      .map(
        (part, i) =>
          `<span class="inline-block overflow-hidden"><span class="reveal-part inline-block" style="transform: translateY(110%)">${part}${splitBy === "words" && i < parts.length - 1 ? "&nbsp;" : ""}</span></span>`
      )
      .join(splitBy === "chars" ? "" : " ");

    const revealParts = container.querySelectorAll(".reveal-part");

    const tween = gsap.fromTo(
      revealParts,
      { y: "110%" },
      {
        y: "0%",
        duration: 0.8,
        stagger: splitBy === "words" ? 0.04 : 0.02,
        delay,
        ease: "power3.out",
        scrollTrigger: {
          trigger: container,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [children, delay, splitBy]);

  return (
    <Tag className={cn(className)}>
      <span ref={containerRef}>{children}</span>
    </Tag>
  );
}
