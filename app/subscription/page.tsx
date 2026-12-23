"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { BOTTOM_NAV_HEIGHT, BottomNav } from "@/components/BottomNav";
import { formatFcfa } from "@/lib/constants/stations";
import { safeTop } from "@/lib/safe-area";
import { buildQuery } from "@/lib/nav";

const STATIONS = ["Avenir Lavage", "Thiaroye Route", "Rufisque Marché"];
const SERVICES = ["Extérieur", "Intérieur", "Aspirateur", "Complet"];
const VEHICLES = ["Audi Q8 · DK 3302 JK", "Moto · DK 5521 AB"];

type Plan = {
  id: string;
  name: string;
  washes: number;
  price: number;
  savings: number;
  popular?: boolean;
};

const PLANS: Plan[] = [
  { id: "decouverte", name: "Découverte", washes: 2, price: 7000, savings: 1000 },
  { id: "pass-auto", name: "Pass Auto", washes: 4, price: 13000, savings: 3000, popular: true },
  { id: "premium", name: "Premium", washes: 8, price: 24000, savings: 8000 },
];

function Chip({ label, isActive, onPress }: { label: string; isActive: boolean; onPress: () => void }) {
  return (
    <button
      type="button"
      onClick={onPress}
      className="flex items-center justify-center rounded-full px-3 py-2"
      style={{
        backgroundColor: isActive ? "#0f1f3d" : "white",
        borderWidth: isActive ? 0 : 1,
        borderColor: "#e1e8f5",
      }}
    >
      <span className="text-xs font-semibold" style={{ color: isActive ? "white" : "#5b6b82" }}>
        {label}
      </span>
    </button>
  );
}

export default function SubscriptionScreen() {
  const router = useRouter();
  const [station, setStation] = useState(STATIONS[0]);
  const [selectedServices, setSelectedServices] = useState<Set<string>>(new Set(["Extérieur", "Aspirateur"]));
  const [vehicle, setVehicle] = useState(VEHICLES[0]);
  const [selectedPlanId, setSelectedPlanId] = useState(PLANS.find((plan) => plan.popular)!.id);

  const toggleService = (service: string) => {
    setSelectedServices((prev) => {
      const next = new Set(prev);
      if (next.has(service)) next.delete(service);
      else next.add(service);
      return next;
    });
  };

  const servicesLabel = SERVICES.filter((service) => selectedServices.has(service)).join(" + ") || "—";

  const choosePlan = (plan: Plan) => {
    router.push(
      `/subscription/payment${buildQuery({
        planId: plan.id,
        planName: plan.name,
        washes: String(plan.washes),
        price: String(plan.price),
        station,
        services: servicesLabel,
        vehicle,
      })}`,
    );
  };

  const selectedPlan = PLANS.find((plan) => plan.id === selectedPlanId)!;

  return (
    <div className="flex min-h-dvh flex-1 flex-col overflow-hidden bg-bg-light">
      <div className="flex flex-row items-center gap-3" style={{ paddingTop: safeTop(8), paddingLeft: 20, paddingRight: 20, paddingBottom: 8 }}>
        <button
          type="button"
          onClick={() => router.back()}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border-light bg-white active:opacity-80"
        >
          <ChevronLeft size={22} color="#0f1f3d" />
        </button>
        <h1 className="flex-1 text-[20px] font-bold text-secondary">Abonnements</h1>
      </div>

      <div
        className="min-h-0 flex-1 overflow-y-auto"
        style={{ paddingLeft: 20, paddingRight: 20, paddingTop: 2, paddingBottom: `calc(${BOTTOM_NAV_HEIGHT} + 84px)` }}
      >
        <div className="flex flex-col gap-3.5">
          <p className="text-[13px] text-text-muted">
            Choisissez votre station et vos services. On calcule la formule pour vous.
          </p>

          <div className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-secondary">1 · Station</span>
            <div className="flex flex-row flex-wrap gap-2">
              {STATIONS.map((item) => (
                <Chip key={item} label={item} isActive={item === station} onPress={() => setStation(item)} />
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-secondary">2 · Services (au choix)</span>
            <div className="flex flex-row flex-wrap gap-2">
              {SERVICES.map((item) => (
                <Chip key={item} label={item} isActive={selectedServices.has(item)} onPress={() => toggleService(item)} />
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-secondary">3 · Véhicule</span>
            <div className="flex flex-row flex-wrap gap-2">
              {VEHICLES.map((item) => (
                <Chip key={item} label={item} isActive={item === vehicle} onPress={() => setVehicle(item)} />
              ))}
            </div>
          </div>

          <span className="text-sm font-semibold text-secondary">4 · Votre formule</span>
          <span className="-mt-2.5 text-xs text-text-muted">
            {station} · {servicesLabel} · {vehicle.split(" · ")[0]}
          </span>

          <div className="flex flex-col gap-2.5">
            {PLANS.map((plan) => {
              const isSelected = plan.id === selectedPlanId;
              return (
                <button
                  type="button"
                  key={plan.id}
                  onClick={() => setSelectedPlanId(plan.id)}
                  className="flex flex-row items-center justify-between rounded-2xl px-4 py-3.5 text-left"
                  style={{
                    backgroundColor: isSelected ? "#dbeafe" : "white",
                    borderWidth: isSelected ? 2 : 1,
                    borderColor: isSelected ? "#2563eb" : "#e1e8f5",
                  }}
                >
                  <span className="flex flex-col gap-0.5">
                    <span className="flex flex-row items-center gap-2">
                      <span className="text-base font-semibold text-secondary">{plan.name}</span>
                      {plan.popular ? (
                        <span className="rounded-full bg-action px-2 py-0.5 text-[11px] font-semibold text-white">Populaire</span>
                      ) : null}
                    </span>
                    <span className="text-[13px] text-text-muted">{plan.washes} lavages / mois</span>
                  </span>
                  <span className="flex flex-col items-end gap-0.5">
                    <span className="text-lg font-bold text-action">{formatFcfa(plan.price)}</span>
                    <span className="text-[11px] font-medium text-[#16a34a]">Économisez {formatFcfa(plan.savings)}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Own fixed action bar, stacked directly above the nav bar (never overlapping/hiding it). */}
      <div
        className="fixed left-1/2 z-40 flex w-full max-w-[402px] -translate-x-1/2 flex-col border-t border-border-light bg-bg-light"
        style={{ bottom: BOTTOM_NAV_HEIGHT, paddingTop: 16, paddingBottom: 16, paddingLeft: 20, paddingRight: 20 }}
      >
        <button
          type="button"
          onClick={() => choosePlan(selectedPlan)}
          className="flex w-full items-center justify-center rounded-xl bg-action"
          style={{ height: 52 }}
        >
          <span className="text-[15px] font-semibold text-white">Choisir {selectedPlan.name}</span>
        </button>
      </div>

      <BottomNav active="subscription" onPlaceholder={() => {}} />
    </div>
  );
}
