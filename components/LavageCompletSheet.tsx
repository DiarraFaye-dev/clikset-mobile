"use client";

import { useEffect, useState } from "react";
import { safeBottom } from "@/lib/safe-area";
import { COMPLETE_INCLUDES, COMPLETE_SAVINGS, formatFcfa } from "@/lib/constants/stations";

type LavageCompletSheetProps = {
  visible: boolean;
  price: number;
  onClose: () => void;
  onChoose: () => void;
};

export function LavageCompletSheet({ visible, price, onClose, onChoose }: LavageCompletSheetProps) {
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
          className="flex flex-col gap-3.5 bg-white px-[clamp(16px,5vw,20px)] pt-3"
          style={{ borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingBottom: safeBottom(24) }}
        >
          <div className="flex items-center justify-center">
            <div className="h-1 w-10 rounded-full" style={{ backgroundColor: "#ccd6e5" }} />
          </div>

          <div className="flex flex-row items-center justify-between">
            <span className="text-xl font-bold text-secondary">Lavage complet</span>
            <span className="text-xl font-bold text-action">{formatFcfa(price)}</span>
          </div>
          <span className="-mt-2 text-[13px] text-text-muted">Tout est inclus · durée environ 45 minutes</span>

          <div className="self-start rounded-full px-2.5 py-1.5" style={{ backgroundColor: "#dbfce8" }}>
            <span className="text-xs font-semibold" style={{ color: "#176633" }}>
              Vous économisez {formatFcfa(COMPLETE_SAVINGS)} par rapport aux services séparés
            </span>
          </div>

          <div>
            {COMPLETE_INCLUDES.map((item, index) => (
              <div
                key={item.name}
                className="flex flex-row items-center gap-3 py-2.5"
                style={index < COMPLETE_INCLUDES.length - 1 ? { borderBottomWidth: 1, borderBottomColor: "#e1e8f5" } : undefined}
              >
                <div
                  className="shrink-0 flex items-center justify-center rounded-full"
                  style={{ width: 22, height: 22, backgroundColor: "#dbfce8" }}
                >
                  <span className="text-xs font-bold" style={{ color: "#17a34a" }}>✓</span>
                </div>
                <div className="flex-1 flex flex-col gap-0.5">
                  <span className="text-sm font-semibold text-secondary">{item.name}</span>
                  <span className="text-xs text-text-muted">{item.detail}</span>
                </div>
                <span className="text-[13px] font-medium" style={{ color: item.price === 0 ? "#17a34a" : "#5c6b82" }}>
                  {item.price === 0 ? "Offert" : formatFcfa(item.price)}
                </span>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={onChoose}
            className="flex items-center justify-center rounded-[14px] bg-action py-4 active:opacity-90"
          >
            <span className="text-base font-semibold text-white">Choisir le lavage complet</span>
          </button>

          <button type="button" onClick={onClose} className="flex items-center justify-center py-1 active:opacity-70">
            <span className="text-sm font-semibold text-text-muted">Fermer</span>
          </button>
        </div>
      </div>
    </div>
  );
}
