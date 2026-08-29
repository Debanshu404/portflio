import React from "react";
import { motion } from "framer-motion";
import { fadeInUp, prefersReducedMotion } from "@/lib/motionVariants";

export function ScrollReveal({
  children,
  className = "",
  variants = fadeInUp,
  viewport = { once: true, margin: "-60px" },
  delay = 0,
}) {
  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={variants}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
