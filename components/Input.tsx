"use client";

import React from "react";

type Props = React.InputHTMLAttributes<HTMLInputElement> & { label?: string };

export default function Input({ label, className = "", ...rest }: Props) {
  return (
    <label className="block w-full">
      {label ? <div className="mb-2 text-sm font-medium text-graphite">{label}</div> : null}
      <input
        className={`w-full rounded-[4px] border border-pale-silver bg-transparent px-3 py-2 text-sm text-carbon-dark placeholder:text-silver-fog focus:border-graphite focus:outline-none transition-all duration-300 ${className}`}
        {...rest}
      />
    </label>
  );
}
