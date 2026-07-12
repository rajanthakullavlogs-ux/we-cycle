"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
}

export default function AnimatedSection({ 
  children, 
  className = "", 
  delay = 0,
  direction = "up"
}: AnimatedSectionProps) {
  
  const getVariants = () => {
    switch(direction) {
      case "up": return { hidden: { opacity: 0, y: 80, scale: 0.95 }, visible: { opacity: 1, y: 0, scale: 1 } };
      case "down": return { hidden: { opacity: 0, y: -80, scale: 0.95 }, visible: { opacity: 1, y: 0, scale: 1 } };
      case "left": return { hidden: { opacity: 0, x: 80, scale: 0.95 }, visible: { opacity: 1, x: 0, scale: 1 } };
      case "right": return { hidden: { opacity: 0, x: -80, scale: 0.95 }, visible: { opacity: 1, x: 0, scale: 1 } };
      case "none": return { hidden: { opacity: 0, scale: 0.95 }, visible: { opacity: 1, scale: 1 } };
      default: return { hidden: { opacity: 0, y: 80, scale: 0.95 }, visible: { opacity: 1, y: 0, scale: 1 } };
    }
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      transition={{ 
        duration: 0.8, 
        delay: delay, 
        type: "spring",
        bounce: 0.4,
        damping: 15
      }}
      variants={getVariants()}
      className={className}
    >
      {children}
    </motion.div>
  );
}
