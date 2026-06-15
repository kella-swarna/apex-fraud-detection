import React from "react";
import { clsx } from "clsx";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "high" | "medium" | "safe" | "neutral";
  className?: string;
}

export const Badge = ({ children, variant = "neutral", className }: BadgeProps) => {
  const variants = {
    high: "bg-[#B91C1C] text-white",
    medium: "bg-[#B45309] text-white",
    safe: "bg-[#15803D] text-white",
    neutral: "bg-[#CBD5E1] text-[#1A202C]",
  };

  return (
    <span className={clsx("text-[10px] font-bold px-2 py-0.5 rounded-full uppercase", variants[variant], className)}>
      {children}
    </span>
  );
};
