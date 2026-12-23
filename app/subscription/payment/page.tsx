"use client";

import { Suspense, useState } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { formatFcfa } from "@/lib/constants/stations";
import { safeBottom, safeTop } from "@/lib/safe-area";
import { buildQuery } from "@/lib/nav";
import paymentWave from "../../../assets/images/payment-wave.png";
import paymentOrangeMoney from "../../../assets/images/payment-orange-money.png";

type PaymentMethodId = "wave" | "orange";

const PAYMENT_METHODS: { id: PaymentMethodId; name: string; subtitle: string }[] = [
  { id: "wave", name: "Wave", subtitle: "Recommandé · paiement mobile" },
  { id: "orange", name: "Orange Money", subtitle: "Paiement mobile" },
];

function SubscriptionPaymentScreenInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const planName = searchParams.get("planName");
  const washes = searchParams.get("washes");
  const price = searchParams.get("price");
  const station = searchParams.get("station");
  const services = searchParams.get("services");
  const vehicle = searchParams.get("vehicle");

  const [method, setMethod] = useState<PaymentMethodId>("wave");
  const [paying, setPaying] = useState(false);

  const priceAmount = Number(price ?? 0);

  const handlePay = () => {
    if (paying) return;
    setPaying(true);
    setTimeout(() => {
      setPaying(false);
      const selected = PAYMENT_METHODS.find((item) => item.id === method)!;
      router.replace(
        `/subscription/activated${buildQuery({
          planName: planName ?? "",
          washes: washes ?? "0",
          price: String(priceAmount),
          method: selected.name,
        })}`,
      );
    }, 900);
  };

  return (
    <div className="flex min-h-dvh flex-1 flex-col overflow-hidden bg-bg-light">
      <div className="flex flex-row items-center gap-3" style={{ paddingTop: safeTop(8), paddingLeft: "clamp(16px, 5vw, 20px)", paddingRight: "clamp(16px, 5vw, 20px)", paddingBottom: 8 }}>
        <button
          type="button"
          onClick={() => router.back()}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border-light bg-white active:opacity-80"
        >
          <ChevronLeft size={22} color="#0f1f3d" />
        </button>
        <h1 className="flex-1 text-[clamp(18px,5vw,20px)] font-bold text-secondary">Paiement de l&apos;abonnement</h1>
      </div>

      <div
        className="min-h-0 flex-1 overflow-y-auto flex flex-col gap-3.5"
        style={{
          paddingLeft: "clamp(16px, 5vw, 20px)",
          paddingRight: "clamp(16px, 5vw, 20px)",
          paddingTop: 4,
          paddingBottom: safeBottom(115),
        }}
      >
        <div className="flex flex-col gap-1 rounded-2xl bg-[#25285a] px-4 py-3.5">
          <span className="text-[11px] font-semibold text-[#60a5fa]">ABONNEMENT MENSUEL</span>
          <span className="text-[17px] font-bold text-white">
            {planName} · {washes} lavages / mois
          </span>
        </div>

        <div className="flex flex-col gap-2.5 rounded-2xl border border-border-light bg-white p-4">
          <div className="flex flex-row items-center justify-between gap-3">
            <span className="flex-1 text-sm text-text-muted">Formule</span>
            <span className="min-w-0 text-right text-sm font-semibold text-secondary">
              {planName} · {washes} lavages
            </span>
          </div>
          <div className="h-px bg-border-light" />
          <div className="flex flex-row items-center justify-between gap-3">
            <span className="flex-1 text-sm text-text-muted">Station</span>
            <span className="min-w-0 text-right text-sm font-semibold text-secondary">{station}</span>
          </div>
          <div className="h-px bg-border-light" />
          <div className="flex flex-row items-center justify-between gap-3">
            <span className="flex-1 text-sm text-text-muted">Services</span>
            <span className="min-w-0 text-right text-sm font-semibold text-secondary">{services}</span>
          </div>
          <div className="h-px bg-border-light" />
          <div className="flex flex-row items-center justify-between gap-3">
            <span className="flex-1 text-sm text-text-muted">Véhicule</span>
            <span className="min-w-0 text-right text-sm font-semibold text-secondary">{vehicle}</span>
          </div>
          <div className="h-px bg-border-light" />
          <div className="flex flex-row items-center justify-between gap-3">
            <span className="flex-1 text-sm text-text-muted">Renouvellement</span>
            <span className="min-w-0 text-right text-sm font-semibold text-secondary">Chaque mois</span>
          </div>
          <div className="h-px bg-border-light" />
          <div className="flex flex-row items-center justify-between gap-3">
            <span className="flex-1 text-sm text-text-muted">Total par mois</span>
            <span className="min-w-0 text-right text-sm font-bold text-action">{formatFcfa(priceAmount)}</span>
          </div>
        </div>

        <span className="text-[15px] font-semibold text-secondary">Moyen de paiement</span>

        <div className="flex flex-col gap-2">
          {PAYMENT_METHODS.map((item) => {
            const isSelected = item.id === method;
            return (
              <button
                type="button"
                key={item.id}
                onClick={() => setMethod(item.id)}
                className="flex flex-row items-center gap-3 rounded-[14px] border px-3.5 py-3 text-left"
                style={{
                  borderWidth: isSelected ? 1.5 : 1,
                  borderColor: isSelected ? "#2563eb" : "#e1e8f5",
                  backgroundColor: isSelected ? "#dcebff" : "white",
                }}
              >
                <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-border-light bg-white">
                  <Image
                    src={item.id === "wave" ? paymentWave : paymentOrangeMoney}
                    alt={item.name}
                    fill
                    className={item.id === "wave" ? "object-cover" : "object-contain"}
                  />
                </div>

                <span className="flex-1 flex flex-col gap-0.5">
                  <span className="text-[15px] font-semibold text-secondary">{item.name}</span>
                  <span className="text-xs text-text-muted">{item.subtitle}</span>
                </span>

                <span
                  className="flex items-center justify-center rounded-full"
                  style={{ width: 22, height: 22, borderWidth: 2, borderColor: isSelected ? "#2563eb" : "#94a3b8", backgroundColor: "white" }}
                >
                  {isSelected ? <span className="rounded-full bg-action" style={{ width: 11, height: 11 }} /> : null}
                </span>
              </button>
            );
          })}
        </div>

        <p className="text-center text-xs text-text-muted">
          Prélèvement chaque mois · résiliable à tout moment depuis votre profil.
        </p>
      </div>

      {/* Own fixed action bar, pinned to the bottom of the screen; content scrolls behind it. */}
      <div
        className="fixed bottom-0 left-1/2 z-40 flex w-full max-w-[430px] -translate-x-1/2 flex-col border-t border-border-light bg-bg-light"
        style={{ paddingTop: 22, paddingBottom: safeBottom(24), paddingLeft: "clamp(16px, 5vw, 20px)", paddingRight: "clamp(16px, 5vw, 20px)" }}
      >
        <button
          type="button"
          disabled={paying}
          onClick={handlePay}
          className="flex w-full flex-row items-center justify-center gap-2 rounded-[14px] py-4"
          style={{ backgroundColor: paying ? "#93b4f2" : "#2563eb" }}
        >
          {paying ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" /> : null}
          <span className="text-base font-semibold text-white">
            {paying ? "Activation en cours..." : `Payer ${formatFcfa(priceAmount)} et activer`}
          </span>
        </button>
      </div>
    </div>
  );
}

export default function SubscriptionPaymentScreen() {
  return (
    <Suspense fallback={null}>
      <SubscriptionPaymentScreenInner />
    </Suspense>
  );
}
