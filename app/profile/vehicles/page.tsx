"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { VEHICLES, VEHICLE_TYPE_LABEL, vehicleInitials, type Vehicle } from "@/lib/constants/vehicles";
import { safeBottom, safeTop } from "@/lib/safe-area";

export default function ProfileVehiclesScreen() {
  const router = useRouter();
  const [vehicles, setVehicles] = useState<Vehicle[]>(() => [...VEHICLES]);

  useEffect(() => {
    setVehicles([...VEHICLES]);
  }, []);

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
        <h1 className="flex-1 text-[clamp(18px,5vw,20px)] font-bold text-secondary">Mes véhicules</h1>
      </div>

      <div className="flex-1 overflow-y-auto" style={{ paddingLeft: "clamp(16px, 5vw, 20px)", paddingRight: "clamp(16px, 5vw, 20px)", paddingTop: 10, paddingBottom: 16 }}>
        <div className="flex flex-col gap-2.5">
          {vehicles.map((vehicle) => (
            <div
              key={vehicle.id}
              className="flex flex-row items-center gap-3 rounded-2xl border p-3.5"
              style={{
                borderWidth: vehicle.isPrimary ? 1.5 : 1,
                borderColor: vehicle.isPrimary ? "#2563eb" : "#e1e8f5",
                backgroundColor: "white",
              }}
            >
              {vehicle.photo ? (
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl">
                  <Image src={vehicle.photo} alt={vehicle.name} fill className="object-cover" />
                </div>
              ) : (
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#dcebff]">
                  <span className="text-base font-bold text-action">{vehicle.initials ?? vehicleInitials(vehicle.name)}</span>
                </div>
              )}

              <div className="min-w-0 flex-1 flex flex-col gap-0.5">
                <span className="text-sm font-semibold text-secondary">{vehicle.name}</span>
                <span className="text-xs text-text-muted">
                  {vehicle.plate} · {VEHICLE_TYPE_LABEL[vehicle.type]}
                </span>
              </div>

              {vehicle.isPrimary ? (
                <span className="shrink-0 rounded-full bg-[#dbeafe] px-2.5 py-1 text-[11px] font-semibold text-action">
                  Principal
                </span>
              ) : null}
            </div>
          ))}
        </div>
      </div>

      <div className="border-t" style={{ borderColor: "#e1e8f5", paddingLeft: "clamp(16px, 5vw, 20px)", paddingRight: "clamp(16px, 5vw, 20px)", paddingTop: 22, paddingBottom: safeBottom(24) }}>
        <Link
          href="/profile/vehicles/add"
          className="flex items-center justify-center rounded-xl bg-action py-3.5 active:opacity-80"
        >
          <span className="text-[15px] font-semibold text-white">+ Ajouter un véhicule</span>
        </Link>
      </div>
    </div>
  );
}
