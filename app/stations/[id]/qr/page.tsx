"use client";

import { Suspense } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { CheckBadgeIcon, QrGlyph } from "@/components/icons";
import { formatFcfa, getStationById } from "@/lib/constants/stations";
import { safeBottom, safeTop } from "@/lib/safe-area";
import { buildQuery } from "@/lib/nav";

function QrScreenInner() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const searchParams = useSearchParams();
  const total = searchParams.get("total");
  const method = searchParams.get("method");
  const dateTime = searchParams.get("dateTime");
  const services = searchParams.get("services");
  const vehicle = searchParams.get("vehicle");
  const reference = searchParams.get("reference");
  const backupCode = searchParams.get("backupCode");
  const station = getStationById(params.id);

  if (!station) {
    return (
      <div className="flex min-h-dvh flex-1 items-center justify-center bg-bg-light">
        <span className="text-secondary">Station introuvable</span>
      </div>
    );
  }

  const totalAmount = Number(total ?? 0);
  const [datePart, timePart] = (dateTime ?? "").split(" · ");
  const digits = (backupCode ?? "").padStart(4, "0").split("").slice(0, 4);

  const goToCancel = () =>
    router.push(
      `/stations/${station.id}/cancel${buildQuery({
        services: services ?? "",
        dateTime: dateTime ?? "",
        total: total ?? "0",
        method: method ?? "",
      })}`,
    );

  return (
    <div className="flex min-h-dvh flex-1 flex-col bg-bg-light">
      <div className="flex flex-1 flex-col gap-2.5" style={{ paddingLeft: "clamp(16px, 5vw, 20px)", paddingRight: "clamp(16px, 5vw, 20px)", paddingTop: safeTop(16) }}>
        <div className="flex flex-row items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#16a34a]">
            <CheckBadgeIcon size={24} />
          </div>
          <div className="min-w-0 flex-1 flex flex-col gap-0.5">
            <h1 className="text-[clamp(18px,5vw,20px)] font-bold text-secondary">Réservation confirmée</h1>
            <p className="text-[13px] text-text-muted">Montrez ce QR à l&apos;agent à votre arrivée</p>
          </div>
        </div>

        <div className="flex flex-col gap-2.5 rounded-[20px] border border-[#e1e8f5] bg-[#dbeafe] p-3.5">
          <div className="flex flex-row items-start justify-between">
            <div className="flex flex-col gap-0.5">
              <span className="text-[10px] font-semibold text-text-muted">JOUR</span>
              <span className="text-xl font-bold text-secondary">{datePart || "—"}</span>
            </div>
            <div className="flex flex-col items-end gap-0.5">
              <span className="text-[10px] font-semibold text-text-muted">HEURE</span>
              <span className="text-xl font-bold text-secondary">{timePart || "—"}</span>
            </div>
          </div>

          <div className="flex flex-row items-start justify-between">
            <div className="flex flex-col gap-0.5">
              <span className="text-[10px] font-semibold text-text-muted">SERVICE</span>
              <span className="text-sm font-semibold text-secondary">{services || "—"}</span>
            </div>
            <div className="flex flex-col items-end gap-0.5">
              <span className="text-[10px] font-semibold text-text-muted">STATION</span>
              <span className="text-sm font-semibold text-secondary">{station.name}</span>
            </div>
          </div>

          <div className="flex flex-row items-start justify-between">
            <div className="flex flex-col gap-0.5">
              <span className="text-[10px] font-semibold text-text-muted">VÉHICULE</span>
              <span className="text-sm font-semibold text-secondary">{vehicle || "—"}</span>
            </div>
            <div className="flex flex-col items-end gap-0.5">
              <span className="text-[10px] font-semibold text-text-muted">PRIX</span>
              <span className="text-sm font-semibold text-secondary">{formatFcfa(totalAmount)}</span>
            </div>
          </div>

          <div className="w-full" style={{ height: 1, borderStyle: "dashed", borderTopWidth: 1.5, borderColor: "#93b4f2" }} />

          <div className="flex flex-col items-center gap-2 rounded-[20px] border border-border-light bg-white px-5 py-3.5">
            <span className="rounded-full bg-[#dcfce7] px-2.5 py-1 text-[11px] font-semibold text-[#16a34a]">
              ✓ Enregistré sur votre téléphone · disponible hors ligne
            </span>

            <QrGlyph size={165} />

            <span className="text-center text-base font-bold text-action">{reference || "—"}</span>
            <span className="text-sm font-semibold text-secondary">Code de secours</span>
            <div className="flex flex-row gap-2.5">
              {digits.map((digit, index) => (
                <div
                  key={index}
                  className="flex items-center justify-center rounded-xl border border-border-light bg-bg-light"
                  style={{ width: 44, height: 38 }}
                >
                  <span className="text-xl font-bold text-secondary">{digit}</span>
                </div>
              ))}
            </div>
            <p className="text-center text-xs text-text-muted">À utiliser si le scan du QR code échoue.</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t" style={{ borderColor: "#e1e8f5", paddingLeft: "clamp(16px, 5vw, 20px)", paddingRight: "clamp(16px, 5vw, 20px)", paddingTop: 22, paddingBottom: safeBottom(24) }}>
        <button
          type="button"
          onClick={() => router.replace("/home")}
          className="flex items-center justify-center rounded-[14px] bg-action py-4"
        >
          <span className="text-base font-semibold text-white">Retour à l&apos;accueil</span>
        </button>
        <button type="button" onClick={goToCancel} className="flex items-center justify-center active:opacity-70">
          <span className="text-sm font-semibold text-red-600">Annuler la réservation</span>
        </button>
      </div>
    </div>
  );
}

export default function QrScreen() {
  return (
    <Suspense fallback={null}>
      <QrScreenInner />
    </Suspense>
  );
}
