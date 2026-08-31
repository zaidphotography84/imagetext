"use client";

import React, { useEffect } from "react";

type Props = {
  message: string;
  show: boolean;
  onClose?: () => void;
  duration?: number;
};

export default function Toast({ message, show, onClose, duration = 4000 }: Props) {
  useEffect(() => {
    if (!show) return;
    const t = setTimeout(() => onClose?.(), duration);
    return () => clearTimeout(t);
  }, [show, duration, onClose]);

  if (!show) return null;

  return (
    <div className="btn-glow fixed right-6 bottom-6 z-50 rounded-md border border-violet-500/30 bg-violet-950/90 px-4 py-2 text-sm text-white">
      {message}
    </div>
  );
}
