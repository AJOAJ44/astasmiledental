"use client";

import { type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface AnimatedBorderProps {
  children: ReactNode;
  className?: string;
  borderRadius?: number;
  color?: string;
}

export function AnimatedBorder({
  children,
  className = "",
  borderRadius = 48,
  color = "#00edff",
}: AnimatedBorderProps) {
  return (
    <div className={cn("relative", className)}>
      <div
        className={cn(
          "-inset-px pointer-events-none absolute rounded-[inherit] border-2 border-transparent border-inset [mask-clip:padding-box,border-box]",
          "[mask-composite:intersect] [mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)]"
        )}
        style={{ borderRadius }}
      >
        <motion.div
          className="absolute aspect-square"
          style={{
            width: 24,
            borderRadius: borderRadius - 4,
            offsetPath: `rect(0 auto auto 0 round ${borderRadius}px)`,
            background: `linear-gradient(90deg, transparent, ${color}, ${color})`,
            boxShadow: `0 0 8px ${color}, 0 0 20px ${color}40`,
          }}
          animate={{
            offsetDistance: ["0%", "100%"],
          }}
          transition={{
            repeat: Number.POSITIVE_INFINITY,
            duration: 4,
            ease: "linear",
          }}
        />
      </div>
      {children}
    </div>
  );
}
