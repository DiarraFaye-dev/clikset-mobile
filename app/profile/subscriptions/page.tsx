"use client";

import { useRouter } from "next/navigation";
import { ChevronLeft, Car } from "lucide-react";
import { safeTop } from "@/lib/safe-area";

type SubscriptionStatus = "active" | "ended";

type SubscriptionHistoryItem = {
  id: string;
  planName: string;
  period: string;
  status: SubscriptionStatus;
};

const HISTORY: SubscriptionHistoryItem[] = [
  { id: "1", planName: "Pass Auto", period: "Depuis le 15 nov. 2026", status: "active" },
  { id: "2", planName: "Découverte", period: "15 oct. – 14 nov. 2026", status: "ended" },
  { id: "3", planName: "Découverte", period: "15 sept. – 14 oct. 2026", status: "ended" },
];

export default function SubscriptionHistoryScreen() {
  const router = useRouter();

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
        <h1 className="flex-1 text-[clamp(18px,5vw,20px)] font-bold text-secondary">Mes abonnements</h1>
      </div>

      <div className="flex flex-col gap-2.5" style={{ paddingLeft: "clamp(16px, 5vw, 20px)", paddingRight: "clamp(16px, 5vw, 20px)", paddingTop: 10 }}>
        {HISTORY.map((item) => (
          <div key={item.id} className="flex flex-row items-center gap-3 rounded-2xl border border-border-light bg-white p-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#dbeafe]">
              <Car size={22} color="#2563eb" />
            </div>
            <div className="min-w-0 flex-1 flex flex-col gap-0.5">
              <span className="text-sm font-semibold text-secondary">{item.planName}</span>
              <span className="text-xs text-text-muted">{item.period}</span>
            </div>
            <span
              className="shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold"
              style={{
                backgroundColor: item.status === "active" ? "#dbeafe" : "#edf2fa",
                color: item.status === "active" ? "#2563eb" : "#6b7894",
              }}
            >
              {item.status === "active" ? "Actif" : "Terminé"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
