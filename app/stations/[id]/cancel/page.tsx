"use client";

import { Suspense, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { Check, ChevronLeft } from "lucide-react";
import { formatFcfa, getStationById } from "@/lib/constants/stations";
import { safeBottom, safeTop } from "@/lib/safe-area";
import { buildQuery } from "@/lib/nav";

const REASONS = ["Changement de programme", "Attente trop longue", "Autre"];

function CancelScreenInner() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const searchParams = useSearchParams();
  const services = searchParams.get("services");
  const dateTime = searchParams.get("dateTime");
  const total = searchParams.get("total");
  const method = searchParams.get("method");
  const station = getStationById(params.id);

  const [reason, setReason] = useState(REASONS[0]);

  if (!station) {
    return (
      <div className="flex min-h-dvh flex-1 items-center justify-center bg-bg-light">
        <span className="text-secondary">Station introuvable</span>
      </div>
    );
  }

  const totalAmount = Number(total ?? 0);

  const handleCancel = () => {
    router.replace(
      `/stations/${station.id}/cancelled${buildQuery({
        dateTime: dateTime ?? "",
        total: String(totalAmount),
        method: method ?? "",
      })}`,
    );
  };

  return (
    <div className="flex min-h-dvh flex-1 flex-col bg-bg-light">
      <div className="flex flex-row items-center gap-3" style={{ paddingTop: safeTop(8), paddingLeft: "clamp(16px, 5vw, 20px)", paddingRight: "clamp(16px, 5vw, 20px)", paddingBottom: 8 }}>
        <button
          type="button"
          onClick={() => router.back()}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border-light bg-white active:opacity-80"
        >
          <ChevronLeft size={22} color="#0f1f3d" />
        </button>
        <h1 className="flex-1 text-[clamp(18px,5vw,20px)] font-bold text-secondary">Annuler la réservation</h1>
      </div>

      <div className="flex-1 flex flex-col gap-3.5" style={{ paddingLeft: "clamp(16px, 5vw, 20px)", paddingRight: "clamp(16px, 5vw, 20px)", paddingTop: 8 }}>
        <div className="flex flex-col gap-2.5 rounded-2xl border border-border-light bg-white p-4">
          <div className="flex flex-row items-center justify-between gap-3">
            <span className="flex-1 text-sm text-text-muted">Station</span>
            <span className="min-w-0 text-right text-sm font-semibold text-secondary">{station.name}</span>
          </div>
          <div className="h-px bg-border-light" />
          <div className="flex flex-row items-center justify-between gap-3">
            <span className="flex-1 text-sm text-text-muted">Date et heure</span>
            <span className="min-w-0 text-right text-sm font-semibold text-secondary">{dateTime || "—"}</span>
          </div>
          <div className="h-px bg-border-light" />
          <div className="flex flex-row items-center justify-between gap-3">
            <span className="flex-1 text-sm text-text-muted">Service</span>
            <span className="min-w-0 text-right text-sm font-semibold text-secondary">{services || "—"}</span>
          </div>
          <div className="h-px bg-border-light" />
          <div className="flex flex-row items-center justify-between gap-3">
            <span className="flex-1 text-sm text-text-muted">Montant</span>
            <span className="min-w-0 text-right text-sm font-bold text-action">{formatFcfa(totalAmount)}</span>
          </div>
        </div>

        <div className="rounded-xl bg-[#fef3c7] px-3.5 py-3">
          <p className="text-[13px] text-[#92400e]">
            Annulation gratuite jusqu&apos;à 1 h avant le créneau. Le remboursement est envoyé sur votre moyen de
            paiement sous 24 h.
          </p>
        </div>

        <span className="text-[15px] font-semibold text-secondary">Motif (facultatif)</span>

        <div className="flex flex-col gap-2">
          {REASONS.map((item) => {
            const isSelected = item === reason;
            return (
              <button
                type="button"
                key={item}
                onClick={() => setReason(item)}
                className="flex flex-row items-center gap-2.5 rounded-xl border px-3.5 py-3 text-left"
                style={{
                  borderWidth: isSelected ? 1.5 : 1,
                  borderColor: isSelected ? "#2563eb" : "#e1e8f5",
                  backgroundColor: isSelected ? "#dbeafe" : "white",
                }}
              >
                <span className="flex-1 text-sm font-medium text-secondary">{item}</span>
                {isSelected ? <Check size={18} color="#2563eb" /> : null}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col gap-2.5 border-t" style={{ borderColor: "#e1e8f5", paddingLeft: "clamp(16px, 5vw, 20px)", paddingRight: "clamp(16px, 5vw, 20px)", paddingTop: 22, paddingBottom: safeBottom(24) }}>
        <button type="button" onClick={handleCancel} className="flex items-center justify-center rounded-[14px] bg-red-600 py-4">
          <span className="text-base font-semibold text-white">Oui, annuler</span>
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="flex items-center justify-center rounded-[14px] border border-action py-4"
        >
          <span className="text-base font-semibold text-action">Garder ma réservation</span>
        </button>
      </div>
    </div>
  );
}

export default function CancelScreen() {
  return (
    <Suspense fallback={null}>
      <CancelScreenInner />
    </Suspense>
  );
}
