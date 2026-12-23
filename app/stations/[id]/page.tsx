"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ChevronLeft, Clock, MapPin, Star } from "lucide-react";
import { BOTTOM_NAV_CLEARANCE, BottomNav } from "@/components/BottomNav";
import { Toast } from "@/components/Toast";
import { useToast } from "@/hooks/useToast";
import {
  formatFcfa,
  getStationById,
  SERVICES,
  STATION_CITY,
  STATION_OPENING_HOURS,
  STATION_REVIEW_COUNT,
} from "@/lib/constants/stations";
import { safeTop } from "@/lib/safe-area";

export default function StationDetailScreen() {
  const { message, showToast } = useToast();
  const params = useParams<{ id: string }>();
  const station = getStationById(params.id);

  if (!station) {
    return (
      <div className="flex min-h-dvh flex-1 items-center justify-center bg-bg-light">
        <span className="text-secondary">Station introuvable</span>
      </div>
    );
  }

  return (
    <>
      <div className="flex min-h-dvh flex-1 flex-col overflow-hidden bg-bg-light">
        <div className="flex flex-row items-center gap-3" style={{ paddingTop: safeTop(8), paddingLeft: "clamp(16px, 5vw, 20px)", paddingRight: "clamp(16px, 5vw, 20px)", paddingBottom: 8 }}>
          <Link
            href="/stations"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border-light bg-white active:opacity-80"
          >
            <ChevronLeft size={22} color="#0f1f3d" />
          </Link>
          <h1 className="flex-1 truncate text-[clamp(18px,5vw,20px)] font-bold text-secondary">{station.name}</h1>
        </div>

        <div
          className="min-h-0 flex-1 overflow-y-auto"
          style={{ paddingLeft: "clamp(16px, 5vw, 20px)", paddingRight: "clamp(16px, 5vw, 20px)", paddingTop: 10, paddingBottom: BOTTOM_NAV_CLEARANCE }}
        >
          <div className="flex flex-col gap-4">
            <div className="relative aspect-[13/5] w-full overflow-hidden rounded-2xl">
              <Image src={station.photo} alt={station.name} fill className="object-cover" />
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex flex-row items-center gap-1.5">
                <Star size={15} color="#f59e0b" fill="#f59e0b" />
                <span className="text-[13px] font-medium text-secondary">
                  {station.rating} · {STATION_REVIEW_COUNT} avis
                </span>
              </div>
              <div className="flex flex-row items-center gap-1.5">
                <MapPin size={14} color="#5b6b82" />
                <span className="text-[13px] text-text-muted">{STATION_CITY}</span>
              </div>
            </div>

            <div className="flex flex-row gap-2.5">
              <span className="rounded-full bg-action px-3 py-1.5 text-[13px] font-medium text-white">
                {STATION_OPENING_HOURS}
              </span>
              <span className="flex flex-row items-center gap-1.5 rounded-full border border-border-light bg-white px-3 py-1.5 text-[13px] font-medium text-secondary">
                <Clock size={14} color="#5b6b82" />
                {station.waitMinutes}
              </span>
            </div>

            <div className="flex flex-col gap-3 rounded-2xl border border-border-light bg-white p-4">
              <span className="text-[15px] font-semibold text-secondary">Services & tarifs</span>

              {SERVICES.map((service, index) => (
                <Link
                  key={service.id}
                  href={`/stations/${station.id}/book`}
                  className={`flex flex-row items-center gap-3 pt-3 active:opacity-80 ${
                    index > 0 ? "border-t border-border-light" : ""
                  }`}
                >
                  <div className="flex-1 flex flex-col gap-0.5">
                    <span className="text-[15px] font-medium text-secondary">{service.name}</span>
                    {service.detail ? <span className="text-[13px] text-text-muted">{service.detail}</span> : null}
                  </div>
                  <span className="text-[15px] font-semibold text-action">{formatFcfa(service.price)}</span>
                </Link>
              ))}
            </div>

            <Link
              href={`/stations/${station.id}/book`}
              className="flex items-center justify-center rounded-2xl bg-action py-4 active:opacity-90"
            >
              <span className="text-base font-semibold text-white">Réserver un créneau</span>
            </Link>
          </div>
        </div>

        <BottomNav active="bookings" onPlaceholder={showToast} />
      </div>

      <Toast message={message} />
    </>
  );
}
