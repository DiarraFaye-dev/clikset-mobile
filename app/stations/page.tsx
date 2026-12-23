"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft, Clock, MapPin, Search, Star } from "lucide-react";
import { BOTTOM_NAV_HEIGHT, BottomNav } from "@/components/BottomNav";
import { Toast } from "@/components/Toast";
import { PinIcon } from "@/components/icons";
import { useToast } from "@/hooks/useToast";
import { AVAILABILITY_LABEL, STATIONS } from "@/lib/constants/stations";
import { safeTop } from "@/lib/safe-area";

export default function StationsScreen() {
  const router = useRouter();
  const { message, showToast } = useToast();
  const [query, setQuery] = useState("");

  return (
    <>
      <div className="flex min-h-dvh flex-1 flex-col overflow-hidden bg-bg-light">
        <div className="flex flex-col gap-2" style={{ paddingTop: safeTop(8), paddingLeft: "clamp(16px, 5vw, 20px)", paddingRight: "clamp(16px, 5vw, 20px)" }}>
          <div className="flex flex-row items-center gap-3">
            <button
              type="button"
              onClick={() => router.back()}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border-light bg-white active:opacity-80"
            >
              <ChevronLeft size={22} color="#0f1f3d" />
            </button>
            <h1 className="flex-1 text-[clamp(18px,5vw,20px)] font-bold text-secondary">Choisir une station</h1>
          </div>

          <div className="flex flex-row items-center gap-1.5">
            <MapPin size={16} color="#5b6b82" />
            <span className="text-sm font-medium text-text-muted">Pikine, Dakar</span>
          </div>
        </div>

        <div
          className="min-h-0 flex-1 overflow-y-auto"
          style={{ paddingLeft: "clamp(16px, 5vw, 20px)", paddingRight: "clamp(16px, 5vw, 20px)", paddingTop: 10, paddingBottom: `calc(${BOTTOM_NAV_HEIGHT} + 16px)` }}
        >
          <div className="flex flex-col gap-3.5">
            <div className="flex flex-row items-center gap-2 rounded-[14px] border border-border-light bg-white px-3.5 py-3">
              <Search size={18} color="#94a3b8" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher une station ou un quartier"
                className="flex-1 text-sm text-secondary placeholder:text-placeholder outline-none"
              />
            </div>

            <div className="flex flex-row">
              <button
                type="button"
                onClick={() => showToast("Filtres à venir")}
                className="flex flex-row items-center gap-1.5 rounded-full border border-action bg-action px-[11px] py-2 active:opacity-80"
              >
                <PinIcon size={14} color="white" />
                <span className="text-[13px] font-medium text-white">Plus proche</span>
              </button>
            </div>

            <h2 className="text-[14px] font-semibold text-secondary">Stations à proximité</h2>

            {STATIONS.map((station) => (
              <Link
                key={station.id}
                href={`/stations/${station.id}`}
                className="flex flex-col gap-2 rounded-2xl border border-border-light bg-white p-3.5 active:opacity-90"
              >
                <div className="relative aspect-[18/5] w-full overflow-hidden rounded-xl">
                  <Image src={station.photo} alt={station.name} fill className="object-cover" />
                </div>

                <div className="flex flex-row items-center gap-2">
                  <span className="flex-1 text-[15px] font-semibold text-secondary">{station.name}</span>
                  <span
                    className={`rounded-[10px] px-2 py-[3px] text-[10px] font-semibold ${
                      station.availability === "available" ? "bg-[#dcfce7] text-[#16a34a]" : "bg-[#fef3c7] text-[#d97706]"
                    }`}
                  >
                    {AVAILABILITY_LABEL[station.availability]}
                  </span>
                </div>

                <div className="flex flex-row items-center gap-1.5">
                  <MapPin size={13} color="#5b6b82" />
                  <span className="text-xs text-text-muted">{station.distanceKm}</span>
                  <span className="w-2.5" />
                  <Clock size={13} color="#5b6b82" />
                  <span className="text-xs text-text-muted">{station.waitMinutes}</span>
                </div>

                <div className="flex flex-row items-center gap-1.5">
                  <span className="flex-1 text-sm font-semibold text-action">{station.priceFrom}</span>
                  <Star size={13} color="#f59e0b" fill="#f59e0b" />
                  <span className="text-xs font-medium text-secondary">{station.rating}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <BottomNav active="bookings" onPlaceholder={showToast} />
      </div>

      <Toast message={message} />
    </>
  );
}
