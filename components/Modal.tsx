"use client";

import React from "react";

type Props = {
  open: boolean;
  onClose: () => void;
  title?: string;
  children?: React.ReactNode;
};

export default function Modal({ open, onClose, title, children }: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative z-10 w-full max-w-2xl rounded-lg border border-violet-500/20 bg-black/85 p-6 text-slate-200 shadow-[0_0_60px_-15px_rgba(168,85,247,0.5)] backdrop-blur-xl">
        {title ? <h2 className="text-lg font-semibold text-white">{title}</h2> : null}
        <div className="mt-4">{children}</div>
        <div className="mt-4 flex justify-end">
          <button onClick={onClose} className="rounded px-3 py-1 text-sm bg-white/5 text-slate-200 transition hover:bg-violet-500/20">Close</button>
        </div>
      </div>
    </div>
  );
}
