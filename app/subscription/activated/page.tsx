"use client";

import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { BigCheckIcon } from "@/components/icons";
import { Notification } from "@/components/Notification";
import { formatFcfa } from "@/lib/constants/stations";
import { safeBottom, safeTop } from "@/lib/safe-area";

const MONTHS_FR = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];

function nextRenewalLabel() {
  const date = new Date();
  date.setMonth(date.getMonth() + 1);
  return `${date.getDate()} ${MONTHS_FR[date.getMonth()]} ${date.getFullYear()}`;
}

function SubscriptionActivatedScreenInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const planName = searchParams.get("planName");
  const washes = searchParams.get("washes");
  const price = searchParams.get("price");
  const method = searchParams.get("method");

  const priceAmount = Number(price ?? 0);
  const renewalLabel = nextRenewalLabel();

  return (
    <div className="flex min-h-dvh flex-1 flex-col bg-bg-light">
      <div className="flex flex-1 flex-col gap-4" style={{ paddingLeft: "clamp(16px, 5vw, 20px)", paddingRight: "clamp(16px, 5vw, 20px)", paddingTop: safeTop(16) }}>
        <Notification
          title={`Abonnement activé · ${formatFcfa(priceAmount)}`}
          time="maintenant"
          message={`${planName} · ${washes} lavages par mois. Prochain renouvellement le ${renewalLabel}.`}
        />

        <div className="flex flex-1 flex-col items-center justify-center gap-3">
          <div className="flex h-[88px] w-[88px] items-center justify-center rounded-full bg-[#16a34a]">
            <BigCheckIcon />
          </div>
          <h1 className="text-center text-[clamp(20px,6vw,24px)] font-bold text-secondary">Abonnement activé</h1>
          <p className="text-center text-sm text-text-muted">Vos {washes} lavages du mois sont disponibles.</p>

          <div className="flex w-full flex-col gap-2.5 rounded-2xl border border-border-light bg-white p-4">
            <div className="flex flex-row items-center justify-between gap-3">
              <span className="flex-1 text-sm text-text-muted">Formule</span>
              <span className="min-w-0 text-right text-sm font-semibold text-secondary">{planName}</span>
            </div>
            <div className="h-px bg-border-light" />
            <div className="flex flex-row items-center justify-between gap-3">
              <span className="flex-1 text-sm text-text-muted">Prochain renouvellement</span>
              <span className="min-w-0 text-right text-sm font-semibold text-secondary">{renewalLabel}</span>
            </div>
            <div className="h-px bg-border-light" />
            <div className="flex flex-row items-center justify-between gap-3">
              <span className="flex-1 text-sm text-text-muted">Montant payé ({method})</span>
              <span className="min-w-0 text-right text-sm font-bold text-action">{formatFcfa(priceAmount)}</span>
            </div>
          </div>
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

export default function SubscriptionActivatedScreen() {
  return (
    <Suspense fallback={null}>
      <SubscriptionActivatedScreenInner />
    </Suspense>
  );
}
