import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const GlassCard = React.forwardRef(
  (
    {
      children,
      className,
      variant = "light", // "light" | "dark"
      glowColor = "orange",
      hoverEffect = true,
      as = "div",
      ...props
    },
    ref
  ) => {
    const Component = motion[as] || motion.div;

    const baseStyles =
      variant === "dark"
        ? "rounded-2xl border border-white/10 bg-[#1C1C1F] text-zinc-100 shadow-xl backdrop-blur-md"
        : "editorial-card bg-white text-zinc-900";

    return (
      <Component
        ref={ref}
        className={cn(baseStyles, className)}
        {...props}
      >
        {children}
      </Component>
    );
  }
);

GlassCard.displayName = "GlassCard";
