"use client";

import { useEffect, useState } from "react";
import { safeBottom } from "@/lib/safe-area";

type ToastProps = {
  message: string | null;
};

export function Toast({ message }: ToastProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Mount with opacity 0 first, then flip to trigger the CSS transition.
    if (message) {
      const raf = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(raf);
    }
    setVisible(false);
  }, [message]);

  if (!message) return null;

  return (
    <div
      style={{ position: "fixed", left: "50%", bottom: safeBottom(32), width: "calc(100% - 48px)", maxWidth: 354, transform: "translateX(-50%)" }}
      className="z-50 flex items-center justify-center"
      aria-hidden
    >
      <div
        className={`rounded-xl bg-primary px-5 py-3 transition-opacity duration-300 ${visible ? "opacity-100" : "opacity-0"}`}
      >
        <span className="text-sm font-medium text-white">{message}</span>
      </div>
    </div>
  );
}
