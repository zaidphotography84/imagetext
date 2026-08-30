"use client";

import React from "react";

type Props = React.InputHTMLAttributes<HTMLInputElement> & { label?: string };

export default function Input({ label, className = "", ...rest }: Props) {
  return (
    <label className="block w-full">
      {label ? <div className="mb-2 text-sm text-slate-300">{label}</div> : null}
      <input
        className={`w-full rounded-xl border border-violet-500/30 bg-black/50 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-violet-500 focus:outline-none ${className}`}
        {...rest}
      />
    </label>
  );
}
