import React from "react";
import { clsx } from "clsx";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "approve" | "block" | "review" | "outline";
}

export const Button = ({ children, variant = "primary", className, ...props }: ButtonProps) => {
  const variants = {
    primary: "bg-[#1C2B3A] text-white hover:bg-[#243447]",
    approve: "bg-[#15803D] text-white hover:bg-[#166534]",
    block: "bg-[#B91C1C] text-white hover:bg-[#991B1B]",
    review: "border border-[#B45309] text-[#B45309] bg-transparent hover:bg-[#FFFBEB]",
    outline: "border border-[#E2E6EA] bg-white text-[#1A202C] hover:bg-gray-50",
  };

  return (
    <button 
      className={clsx("rounded-md px-4 py-2 font-medium transition-colors text-sm flex items-center justify-center gap-2", variants[variant], className)}
      {...props}
    >
      {children}
    </button>
  );
};
