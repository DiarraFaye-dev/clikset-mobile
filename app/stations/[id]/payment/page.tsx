"use client";

import { Suspense, useState } from "react";
import Image from "next/image";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { formatFcfa, getStationById } from "@/lib/constants/stations";
import { safeBottom, safeTop } from "@/lib/safe-area";
import { buildQuery } from "@/lib/nav";
import paymentWave from "../../../../assets/images/payment-wave.png";
import paymentOrangeMoney from "../../../../assets/images/payment-orange-money.png";

type PaymentMethodId = "wave" | "orange" | "cash";

const PAYMENT_METHODS: { id: PaymentMethodId; name: string; subtitle: string }[] = [
  { id: "wave", name: "Wave", subtitle: "Recommandé · paiement mobile" },
  { id: "orange", name: "Orange Money", subtitle: "Paiement mobile" },
  { id: "cash", name: "Payer sur place", subtitle: "Espèces au lavage" },
];

function generateReference(method: PaymentMethodId) {
  const prefix = method === "wave" ? "WV" : method === "orange" ? "OM" : "ESP";
  const code = Math.floor(10000 + Math.random() * 90000);
  return `${prefix}-${code}`;
}

function generateBackupCode() {
  return String(Math.floor(1000 + Math.random() * 9000));
}

function PaymentScreenInner() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const searchParams = useSearchParams();
  const services = searchParams.get("services");
  const dateTime = searchParams.get("dateTime");
  const total = searchParams.get("total");
  const vehicle = searchParams.get("vehicle");
  const station = getStationById(params.id);

  const [method, setMethod] = useState<PaymentMethodId>("wave");
  const [paying, setPaying] = useState(false);

  if (!station) {
    return (
      <div className="flex min-h-dvh flex-1 items-center justify-center bg-bg-light">
        <span className="text-secondary">Station introuvable</span>
      </div>
    );
  }

  const totalAmount = Number(total ?? 0);

  const handlePay = () => {
    if (paying) return;
    setPaying(true);
    setTimeout(() => {
      setPaying(false);
      const selected = PAYMENT_METHODS.find((item) => item.id === method)!;
      router.replace(
        `/stations/${station.id}/success${buildQuery({
          total: String(totalAmount),
          method: selected.name,
          dateTime: dateTime ?? "",
          services: services ?? "",
          vehicle: vehicle ?? "",
          reference: generateReference(method),
          backupCode: generateBackupCode(),
        })}`,
      );
    }, 900);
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
        <h1 className="flex-1 text-[clamp(18px,5vw,20px)] font-bold text-secondary">Paiement</h1>
      </div>

      <div className="flex-1 flex flex-col gap-3.5" style={{ paddingLeft: "clamp(16px, 5vw, 20px)", paddingRight: "clamp(16px, 5vw, 20px)", paddingTop: 8 }}>
        <div className="flex flex-col gap-2.5 rounded-2xl border border-border-light bg-white p-4">
          <div className="flex flex-row items-center justify-between gap-3">
            <span className="flex-1 text-sm text-text-muted">{services || "—"}</span>
            <span className="min-w-0 text-right text-sm font-semibold text-secondary">{station.name}</span>
          </div>
          <div className="h-px bg-border-light" />
          <div className="flex flex-row items-center justify-between gap-3">
            <span className="flex-1 text-sm text-text-muted">Véhicule</span>
            <span className="min-w-0 text-right text-sm font-semibold text-secondary">{vehicle || "—"}</span>
          </div>
          <div className="h-px bg-border-light" />
          <div className="flex flex-row items-center justify-between gap-3">
            <span className="flex-1 text-sm text-text-muted">Date et heure</span>
            <span className="min-w-0 text-right text-sm font-semibold text-secondary">{dateTime || "—"}</span>
          </div>
          <div className="h-px bg-border-light" />
          <div className="flex flex-row items-center justify-between gap-3">
            <span className="flex-1 text-sm text-text-muted">Total à payer</span>
            <span className="min-w-0 text-right text-sm font-bold text-action">{formatFcfa(totalAmount)}</span>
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
                {item.id === "cash" ? (
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#64748b]">
                    <span className="text-[13px] font-bold text-white">€</span>
                  </div>
                ) : (
                  <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-border-light bg-white">
                    <Image
                      src={item.id === "wave" ? paymentWave : paymentOrangeMoney}
                      alt={item.name}
                      fill
                      className={item.id === "wave" ? "object-cover" : "object-contain"}
                    />
                  </div>
                )}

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
          Paiement sécurisé · vous recevrez une notification de confirmation.
        </p>
      </div>

      <div className="border-t" style={{ borderColor: "#e1e8f5", paddingLeft: "clamp(16px, 5vw, 20px)", paddingRight: "clamp(16px, 5vw, 20px)", paddingTop: 22, paddingBottom: safeBottom(24) }}>
        <button
          type="button"
          disabled={paying}
          onClick={handlePay}
          className="flex w-full flex-row items-center justify-center gap-2 rounded-[14px] py-4"
          style={{ backgroundColor: paying ? "#93b4f2" : "#2563eb" }}
        >
          {paying ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" /> : null}
          <span className="text-base font-semibold text-white">
            {paying ? "Paiement en cours..." : `Payer ${formatFcfa(totalAmount)}`}
          </span>
        </button>
      </div>
    </div>
  );
}

export default function PaymentScreen() {
  return (
    <Suspense fallback={null}>
      <PaymentScreenInner />
    </Suspense>
  );
}
