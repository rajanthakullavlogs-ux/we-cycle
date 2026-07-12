"use client";

import { useEffect, useState, useRef } from "react";
import { useInView } from "framer-motion";

interface AnimatedCounterProps {
  end: number;
  duration?: number; // duration in seconds
  prefix?: string;
  suffix?: string;
}

export default function AnimatedCounter({ end, duration = 2, prefix = "", suffix = "" }: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let startTime: number | null = null;
      const animateCount = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = timestamp - startTime;
        const progressRatio = Math.min(progress / (duration * 1000), 1);
        
        // Easing function: easeOutExpo
        const easeOutExpo = progressRatio === 1 ? 1 : 1 - Math.pow(2, -10 * progressRatio);
        
        setCount(Math.floor(easeOutExpo * end));

        if (progressRatio < 1) {
          requestAnimationFrame(animateCount);
        } else {
          setCount(end);
        }
      };
      
      requestAnimationFrame(animateCount);
    }
  }, [isInView, end, duration]);

  // Format the number with commas
  const formattedCount = new Intl.NumberFormat('en-US').format(count);

  return (
    <span ref={ref}>
      {prefix}{formattedCount}{suffix}
    </span>
  );
}
