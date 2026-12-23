"use client";

import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { BigCheckIcon } from "@/components/icons";
import { Notification } from "@/components/Notification";
import { formatFcfa } from "@/lib/constants/stations";
import { safeBottom, safeTop } from "@/lib/safe-area";

function CancelledScreenInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const total = searchParams.get("total");
  const dateTime = searchParams.get("dateTime");
  const method = searchParams.get("method");

  const totalAmount = Number(total ?? 0);
  const [datePart, timePart] = (dateTime ?? "").split(" · ");

  return (
    <div className="flex min-h-dvh flex-1 flex-col bg-bg-light">
      <div className="flex flex-1 flex-col gap-4" style={{ paddingLeft: "clamp(16px, 5vw, 20px)", paddingRight: "clamp(16px, 5vw, 20px)", paddingTop: safeTop(16) }}>
        <Notification
          title="Réservation annulée"
          time="maintenant"
          message={
            method
              ? `Votre remboursement de ${formatFcfa(totalAmount)} arrivera sous 24 h sur ${method}.`
              : `Votre remboursement de ${formatFcfa(totalAmount)} arrivera sous 24 h.`
          }
        />

        <div className="flex flex-1 flex-col items-center justify-center gap-3">
          <div className="flex h-[88px] w-[88px] items-center justify-center rounded-full bg-[#94a3b8]">
            <BigCheckIcon />
          </div>
          <h1 className="text-center text-[clamp(20px,6vw,24px)] font-bold text-secondary">Réservation annulée</h1>
          <p className="text-center text-sm text-text-muted">
            {datePart && timePart ? `Le créneau du ${datePart} à ${timePart} a été libéré.` : "Le créneau a été libéré."}
          </p>
        </div>
      </div>

      <div className="border-t" style={{ borderColor: "#e1e8f5", paddingLeft: "clamp(16px, 5vw, 20px)", paddingRight: "clamp(16px, 5vw, 20px)", paddingTop: 22, paddingBottom: safeBottom(24) }}>
        <button type="button" onClick={() => router.replace("/home")} className="flex w-full items-center justify-center rounded-[14px] bg-action py-4">
          <span className="text-base font-semibold text-white">Retour à l&apos;accueil</span>
        </button>
      </div>
    </div>
  );
}

export default function CancelledScreen() {
  return (
    <Suspense fallback={null}>
      <CancelledScreenInner />
    </Suspense>
  );
}
