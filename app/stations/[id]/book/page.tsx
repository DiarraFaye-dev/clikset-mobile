"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { LavageCompletSheet } from "@/components/LavageCompletSheet";
import {
  COMPLETE_SAVINGS,
  DATES,
  SERVICE_SHORT_LABEL,
  SERVICES,
  TIME_SLOTS,
  formatFcfa,
  getStationById,
  type ServiceId,
} from "@/lib/constants/stations";
import { safeBottom, safeTop } from "@/lib/safe-area";
import { buildQuery } from "@/lib/nav";

const BOOKING_SERVICE_ORDER: ServiceId[] = ["exterior", "interior", "vacuum", "complete"];
const BOOKING_SERVICES = BOOKING_SERVICE_ORDER.map((id) => SERVICES.find((service) => service.id === id)!);

export default function BookingScreen() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const station = getStationById(params.id);

  const [selectedServices, setSelectedServices] = useState<Set<ServiceId>>(new Set(["exterior", "vacuum"]));
  const [selectedDate, setSelectedDate] = useState(DATES[0].id);
  const [selectedSlot, setSelectedSlot] = useState("10:00");
  const [sheetVisible, setSheetVisible] = useState(false);

  if (!station) {
    return (
      <div className="flex min-h-dvh flex-1 items-center justify-center bg-bg-light">
        <span className="text-secondary">Station introuvable</span>
      </div>
    );
  }

  const toggleService = (serviceId: ServiceId) => {
    setSelectedServices((prev) => {
      if (serviceId === "complete") {
        return prev.has("complete") ? new Set() : new Set<ServiceId>(["complete"]);
      }
      const next = new Set(prev);
      next.delete("complete");
      if (next.has(serviceId)) next.delete(serviceId);
      else next.add(serviceId);
      return next;
    });
  };

  const completeService = SERVICES.find((service) => service.id === "complete")!;
  const total = selectedServices.has("complete")
    ? completeService.price
    : SERVICES.filter((service) => selectedServices.has(service.id)).reduce((sum, service) => sum + service.price, 0);

  const goBack = () => router.push(`/stations/${station.id}`);

  const handleContinue = () => {
    const servicesLabel = selectedServices.has("complete")
      ? SERVICE_SHORT_LABEL.complete
      : BOOKING_SERVICES.filter((service) => selectedServices.has(service.id))
          .map((service) => SERVICE_SHORT_LABEL[service.id])
          .join(" + ");
    const dateLabel = DATES.find((date) => date.id === selectedDate)!.fullLabel;

    router.push(
      `/stations/${station.id}/vehicle${buildQuery({
        services: servicesLabel,
        dateTime: `${dateLabel} · ${selectedSlot}`,
        total: String(total),
      })}`,
    );
  };

  return (
    <>
      <div className="flex min-h-dvh flex-1 flex-col bg-bg-light">
        <div className="flex flex-row items-center gap-3" style={{ paddingTop: safeTop(8), paddingLeft: "clamp(16px, 5vw, 20px)", paddingRight: "clamp(16px, 5vw, 20px)", paddingBottom: 8 }}>
          <button
            type="button"
            onClick={goBack}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border-light bg-white active:opacity-80"
          >
            <ChevronLeft size={22} color="#0f1f3d" />
          </button>
          <h1 className="flex-1 text-[clamp(18px,5vw,20px)] font-bold text-secondary">Réserver un créneau</h1>
        </div>

        <div className="flex-1 overflow-y-auto" style={{ paddingLeft: "clamp(16px, 5vw, 20px)", paddingRight: "clamp(16px, 5vw, 20px)", paddingTop: 10, paddingBottom: 16 }}>
          <div className="flex flex-col gap-2.5">
            <span className="text-[15px] font-semibold text-secondary">Services · plusieurs choix possibles</span>

            <div className="flex flex-col gap-2">
              {BOOKING_SERVICES.map((service) => {
                const isSelected = selectedServices.has(service.id);
                const isComplete = service.id === "complete";
                return (
                  <button
                    type="button"
                    key={service.id}
                    onClick={() => toggleService(service.id)}
                    className="flex flex-row items-center gap-3 rounded-[14px] border text-left"
                    style={{
                      paddingLeft: 14,
                      paddingRight: 14,
                      paddingTop: isComplete ? 9 : 12,
                      paddingBottom: isComplete ? 9 : 12,
                      borderWidth: isSelected ? 1.5 : 1,
                      borderColor: isSelected ? "#2563eb" : "#e1e8f5",
                      backgroundColor: isSelected ? "#dcebff" : "white",
                    }}
                  >
                    <span
                      className="shrink-0 flex items-center justify-center rounded-[6px]"
                      style={{
                        width: 22,
                        height: 22,
                        borderWidth: 1.5,
                        borderColor: isSelected ? "#2563eb" : "#94a3b8",
                        backgroundColor: isSelected ? "#2563eb" : "white",
                      }}
                    >
                      {isSelected ? <span className="text-xs font-bold text-white">✓</span> : null}
                    </span>
                    <span className="flex-1 flex flex-col gap-0.5">
                      <span className="text-[15px] font-semibold text-secondary">{service.name}</span>
                      {isComplete ? <span className="text-[13px] text-text-muted">{service.detail}</span> : null}
                    </span>
                    <span className="flex flex-col items-end" style={{ width: 100 }}>
                      <span className="text-[15px] font-semibold text-action">{formatFcfa(service.price)}</span>
                      {isComplete ? (
                        <span className="text-[13px] font-medium text-[#17a34a]">
                          Économie {formatFcfa(COMPLETE_SAVINGS)}
                        </span>
                      ) : null}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setSheetVisible(true)}
              className="self-start py-1 text-left active:opacity-70"
            >
              <span className="text-xs font-semibold text-action">Voir le détail du lavage complet ›</span>
            </button>

            <h2 className="mt-4 text-[15px] font-semibold text-secondary">Date</h2>
            <div className="flex flex-row gap-2">
              {DATES.map((date) => {
                const isSelected = date.id === selectedDate;
                return (
                  <button
                    type="button"
                    key={date.id}
                    onClick={() => setSelectedDate(date.id)}
                    className="flex flex-1 flex-col items-center gap-0.5 rounded-xl border py-2.5"
                    style={{ borderColor: isSelected ? "#2563eb" : "#e1e8f5", backgroundColor: isSelected ? "#2563eb" : "white" }}
                  >
                    <span className={`text-xs font-medium ${isSelected ? "text-white" : "text-text-muted"}`}>
                      {date.label}
                    </span>
                    <span className={`text-[18px] font-bold ${isSelected ? "text-white" : "text-secondary"}`}>
                      {date.day}
                    </span>
                  </button>
                );
              })}
            </div>

            <h2 className="mt-4 text-[15px] font-semibold text-secondary">Créneau</h2>
            <div className="flex flex-col gap-2">
              <div className="flex flex-row gap-2">
                {TIME_SLOTS.slice(0, 3).map((slot) => (
                  <TimeSlotButton key={slot.id} slot={slot} isSelected={slot.id === selectedSlot} onPress={setSelectedSlot} />
                ))}
              </div>
              <div className="flex flex-row gap-2">
                {TIME_SLOTS.slice(3, 6).map((slot) => (
                  <TimeSlotButton key={slot.id} slot={slot} isSelected={slot.id === selectedSlot} onPress={setSelectedSlot} />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t" style={{ borderColor: "#e1e8f5", paddingLeft: "clamp(16px, 5vw, 20px)", paddingRight: "clamp(16px, 5vw, 20px)", paddingTop: 22, paddingBottom: safeBottom(24) }}>
          <div className="flex flex-row items-center justify-between pb-4">
            <span className="text-sm text-text-muted">Total</span>
            <span className="text-base font-bold text-action">{formatFcfa(total)}</span>
          </div>
          <button
            type="button"
            disabled={selectedServices.size === 0}
            onClick={handleContinue}
            className="flex items-center justify-center rounded-[14px] py-4"
            style={{ backgroundColor: selectedServices.size === 0 ? "#93b4f2" : "#2563eb", width: "100%" }}
          >
            <span className="text-base font-semibold text-white">Continuer vers le paiement</span>
          </button>
          <button type="button" onClick={goBack} className="mt-3 flex w-full items-center justify-center active:opacity-70">
            <span className="text-sm font-semibold text-red-600">Annuler la réservation</span>
          </button>
        </div>
      </div>

      <LavageCompletSheet
        visible={sheetVisible}
        price={completeService.price}
        onClose={() => setSheetVisible(false)}
        onChoose={() => {
          setSelectedServices(new Set(["complete"]));
          setSheetVisible(false);
        }}
      />
    </>
  );
}

function TimeSlotButton({
  slot,
  isSelected,
  onPress,
}: {
  slot: { id: string; available: boolean };
  isSelected: boolean;
  onPress: (id: string) => void;
}) {
  return (
    <button
      type="button"
      disabled={!slot.available}
      onClick={() => onPress(slot.id)}
      className="flex flex-1 items-center justify-center rounded-xl border py-3"
      style={{
        borderColor: isSelected ? "#2563eb" : "#e1e8f5",
        backgroundColor: isSelected ? "#2563eb" : slot.available ? "white" : "#edf1fa",
      }}
    >
      <span className="text-sm font-semibold" style={{ color: isSelected ? "white" : slot.available ? "#0f1f3d" : "#94a3b8" }}>
        {slot.id}
      </span>
    </button>
  );
}
