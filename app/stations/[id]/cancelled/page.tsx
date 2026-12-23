"use client";

import { Suspense } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { BigCheckIcon } from "@/components/icons";
import { formatFcfa } from "@/lib/constants/stations";
import { safeBottom, safeTop } from "@/lib/safe-area";
import appIcon from "../../../../assets/images/notification-icon.png";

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
      <div className="flex flex-1 flex-col gap-4" style={{ paddingLeft: 20, paddingRight: 20, paddingTop: safeTop(16) }}>
        <div
          className="flex flex-row gap-3 rounded-[18px] border border-border-light bg-white px-3.5 py-3"
          style={{ boxShadow: "0 6px 16px rgba(0,0,0,0.12)" }}
        >
          <Image src={appIcon} alt="" width={30} height={30} className="rounded-[7.5px] object-cover" />
          <div className="min-w-0 flex-1 flex flex-col gap-0.5">
            <div className="flex flex-row items-center gap-1.5">
              <span className="flex-1 text-[11px] font-semibold text-text-muted">CLIKSET</span>
              <span className="text-[11px] text-placeholder">maintenant</span>
            </div>
            <span className="text-sm font-bold text-secondary">Réservation annulée</span>
            <span className="text-[13px] text-text-muted">
              {method
                ? `Votre remboursement de ${formatFcfa(totalAmount)} arrivera sous 24 h sur ${method}.`
                : `Votre remboursement de ${formatFcfa(totalAmount)} arrivera sous 24 h.`}
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center gap-3">
          <div className="flex h-[88px] w-[88px] items-center justify-center rounded-full bg-[#94a3b8]">
            <BigCheckIcon />
          </div>
          <h1 className="text-center text-2xl font-bold text-secondary">Réservation annulée</h1>
          <p className="text-center text-sm text-text-muted">
            {datePart && timePart ? `Le créneau du ${datePart} à ${timePart} a été libéré.` : "Le créneau a été libéré."}
          </p>
        </div>
      </div>

      <div className="border-t" style={{ borderColor: "#e1e8f5", paddingLeft: 20, paddingRight: 20, paddingTop: 16, paddingBottom: safeBottom(20) }}>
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
