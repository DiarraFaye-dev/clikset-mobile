"use client";

import { useEffect, useState } from "react";
import { Camera, Image as ImageIcon } from "lucide-react";
import { safeBottom } from "@/lib/safe-area";

type PhotoSourceSheetProps = {
  visible: boolean;
  onClose: () => void;
  onPickCamera: () => void;
  onPickLibrary: () => void;
};

export function PhotoSourceSheet({ visible, onClose, onPickCamera, onPickLibrary }: PhotoSourceSheetProps) {
  const [renderSheet, setRenderSheet] = useState(visible);
  const [animateIn, setAnimateIn] = useState(false);

  useEffect(() => {
    if (visible) {
      setRenderSheet(true);
      const raf = requestAnimationFrame(() => setAnimateIn(true));
      return () => cancelAnimationFrame(raf);
    }
    setAnimateIn(false);
    const t = setTimeout(() => setRenderSheet(false), 250);
    return () => clearTimeout(t);
  }, [visible]);

  if (!renderSheet) return null;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal>
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-secondary transition-opacity duration-300 ${animateIn ? "opacity-55" : "opacity-0"}`}
      />

      <div
        className={`absolute inset-x-0 bottom-0 transition-transform duration-300 ${animateIn ? "translate-y-0" : "translate-y-full"}`}
      >
        <div
          className="flex flex-col gap-3 bg-white px-[clamp(16px,5vw,20px)] pt-3"
          style={{ borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingBottom: safeBottom(24) }}
        >
          <div className="flex items-center justify-center">
            <div className="h-1 w-10 rounded-full" style={{ backgroundColor: "#ccd6e5" }} />
          </div>

          <span className="text-xl font-bold text-secondary">Choisir une photo</span>

          <button
            type="button"
            onClick={onPickCamera}
            className="flex flex-row items-center gap-3 rounded-2xl border border-border-light bg-white px-4 py-3.5 active:opacity-80"
          >
            <div className="flex items-center justify-center rounded-full bg-[#dbeafe]" style={{ width: 40, height: 40 }}>
              <Camera size={20} color="#2563eb" />
            </div>
            <div className="flex flex-1 flex-col gap-0.5 text-left">
              <span className="text-sm font-semibold text-secondary">Prendre une photo</span>
              <span className="text-xs text-text-muted">Utiliser l&rsquo;appareil photo</span>
            </div>
          </button>

          <button
            type="button"
            onClick={onPickLibrary}
            className="flex flex-row items-center gap-3 rounded-2xl border border-border-light bg-white px-4 py-3.5 active:opacity-80"
          >
            <div className="flex items-center justify-center rounded-full bg-[#dbeafe]" style={{ width: 40, height: 40 }}>
              <ImageIcon size={20} color="#2563eb" />
            </div>
            <div className="flex flex-1 flex-col gap-0.5 text-left">
              <span className="text-sm font-semibold text-secondary">Choisir dans la galerie</span>
              <span className="text-xs text-text-muted">Depuis vos photos enregistrées</span>
            </div>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="flex items-center justify-center rounded-xl bg-[#fbe3df] py-3 active:opacity-80"
          >
            <span className="text-sm font-semibold" style={{ color: "#d9442b" }}>Annuler</span>
          </button>
        </div>
      </div>
    </div>
  );
}
