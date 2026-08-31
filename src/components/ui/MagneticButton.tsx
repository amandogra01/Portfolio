"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  type?: "button" | "submit";
  disabled?: boolean;
  external?: boolean;
}

const variantStyles = {
  primary:
    "bg-accent text-accent-contrast hover:bg-accent-hover hover:shadow-[0_0_30px_color-mix(in_srgb,var(--accent)_30%,transparent)] border-transparent",
  secondary:
    "glass text-text hover:border-accent/30 hover:text-accent border-border",
  ghost: "text-text-secondary hover:text-accent border-transparent bg-transparent",
};

const sizeStyles = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

/**
 * Button with magnetic hover effect — cursor subtly pulls the element toward the pointer.
 */
export default function MagneticButton({
  children,
  className,
  href,
  onClick,
  variant = "primary",
  size = "md",
  type = "button",
  disabled = false,
  external = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPosition({ x: x * 0.2, y: y * 0.2 });
  };

  const handleMouseLeave = () => setPosition({ x: 0, y: 0 });

  const baseClasses = cn(
    "relative inline-flex items-center justify-center gap-2 rounded-full font-medium",
    "border transition-all duration-300 ease-out",
    "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent",
    variantStyles[variant],
    sizeStyles[size],
    disabled && "pointer-events-none opacity-50",
    className
  );

  const motionProps = {
    animate: { x: position.x, y: position.y },
    transition: { type: "spring" as const, stiffness: 150, damping: 15, mass: 0.1 },
  };

  const wrapperClass = cn(
    "inline-block",
    className?.includes("w-full") && "block w-full"
  );

  if (href) {
    return (
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        {...motionProps}
        className={wrapperClass}
      >
        <a
          href={href}
          className={baseClasses}
          data-cursor="hover"
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
        >
          {children}
        </a>
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...motionProps}
      className={wrapperClass}
    >
      <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        className={cn(baseClasses, className?.includes("w-full") && "w-full")}
        data-cursor="hover"
      >
        {children}
      </button>
    </motion.div>
  );
}
