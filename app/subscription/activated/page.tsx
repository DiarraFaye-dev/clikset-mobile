"use client";

import { Suspense } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { BigCheckIcon } from "@/components/icons";
import { formatFcfa } from "@/lib/constants/stations";
import { safeBottom, safeTop } from "@/lib/safe-area";
import appIcon from "../../../assets/images/notification-icon.png";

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
            <span className="text-sm font-bold text-secondary">Abonnement activé · {formatFcfa(priceAmount)}</span>
            <span className="text-[13px] text-text-muted">
              {planName} · {washes} lavages par mois. Prochain renouvellement le {renewalLabel}.
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center gap-3">
          <div className="flex h-[88px] w-[88px] items-center justify-center rounded-full bg-[#16a34a]">
            <BigCheckIcon />
          </div>
          <h1 className="text-center text-2xl font-bold text-secondary">Abonnement activé</h1>
          <p className="text-center text-sm text-text-muted">Vos {washes} lavages du mois sont disponibles.</p>

          <div className="flex w-full flex-col gap-2.5 rounded-2xl border border-border-light bg-white p-4">
            <div className="flex flex-row items-center gap-2">
              <span className="flex-1 text-sm text-text-muted">Formule</span>
              <span className="text-sm font-semibold text-secondary">{planName}</span>
            </div>
            <div className="h-px bg-border-light" />
            <div className="flex flex-row items-center gap-2">
              <span className="flex-1 text-sm text-text-muted">Prochain renouvellement</span>
              <span className="text-sm font-semibold text-secondary">{renewalLabel}</span>
            </div>
            <div className="h-px bg-border-light" />
            <div className="flex flex-row items-center gap-2">
              <span className="flex-1 text-sm text-text-muted">Montant payé ({method})</span>
              <span className="text-sm font-bold text-action">{formatFcfa(priceAmount)}</span>
            </div>
          </div>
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

export default function SubscriptionActivatedScreen() {
  return (
    <Suspense fallback={null}>
      <SubscriptionActivatedScreenInner />
    </Suspense>
  );
}
