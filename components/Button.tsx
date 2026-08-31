"use client";

import React from "react";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary";
};

export default function Button({ variant = "primary", className = "", children, ...rest }: Props) {
  const base = "inline-flex items-center justify-center rounded-[4px] px-4 h-10 text-sm font-medium transition-all duration-300";
  const variants: Record<string, string> = {
    primary: "bg-electric-blue text-white hover:bg-opacity-90",
    secondary: "bg-white text-graphite border border-pale-silver hover:bg-light-ash",
  };

  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </button>
  );
}
