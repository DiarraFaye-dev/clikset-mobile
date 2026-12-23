"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { PhotoSourceSheet } from "@/components/PhotoSourceSheet";
import { Toast } from "@/components/Toast";
import { formatFcfa, getStationById } from "@/lib/constants/stations";
import { VEHICLES, addVehicleFromPhoto, vehicleInitials, type Vehicle } from "@/lib/constants/vehicles";
import { useToast } from "@/hooks/useToast";
import { safeBottom, safeTop } from "@/lib/safe-area";
import { buildQuery } from "@/lib/nav";

function VehicleScreenInner() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const searchParams = useSearchParams();
  const services = searchParams.get("services");
  const dateTime = searchParams.get("dateTime");
  const total = searchParams.get("total");
  const station = getStationById(params.id);

  const [vehicles, setVehicles] = useState<Vehicle[]>(() => [...VEHICLES]);
  const [selectedId, setSelectedId] = useState<string | undefined>(() => VEHICLES[0]?.id);
  const [sheetVisible, setSheetVisible] = useState(false);
  const { message, showToast } = useToast();

  const cameraInputRef = useRef<HTMLInputElement>(null);
  const libraryInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setVehicles([...VEHICLES]);
    setSelectedId((current) => current ?? VEHICLES[VEHICLES.length - 1]?.id);
  }, []);

  if (!station) {
    return (
      <div className="flex min-h-dvh flex-1 items-center justify-center bg-bg-light">
        <span className="text-secondary">Station introuvable</span>
      </div>
    );
  }

  const goBack = () => router.push(`/stations/${station.id}/book`);

  const handleContinue = () => {
    const vehicle = vehicles.find((item) => item.id === selectedId);
    if (!vehicle) return;
    router.push(
      `/stations/${station.id}/payment${buildQuery({
        services: services ?? "",
        dateTime: dateTime ?? "",
        total: total ?? "0",
        vehicle: `${vehicle.name} · ${vehicle.plate}`,
      })}`,
    );
  };

  const addFromFile = (file: File) => {
    const uri = URL.createObjectURL(file);
    const newId = addVehicleFromPhoto(uri);
    setVehicles([...VEHICLES]);
    setSelectedId(newId);
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    try {
      addFromFile(file);
    } catch {
      showToast("Impossible de charger la photo, réessayez");
    }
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
          <h1 className="flex-1 text-[clamp(18px,5vw,20px)] font-bold text-secondary">Choisir le véhicule</h1>
        </div>

        <div className="flex-1 overflow-y-auto" style={{ paddingLeft: "clamp(16px, 5vw, 20px)", paddingRight: "clamp(16px, 5vw, 20px)", paddingTop: 10, paddingBottom: 16 }}>
          <div className="flex flex-col gap-2.5">
            {vehicles.length === 0 ? (
              <Link href="/profile/vehicles/add" className="self-start py-1 active:opacity-70">
                <span className="text-[16px] font-semibold text-action">+ Ajouter votre véhicule</span>
              </Link>
            ) : (
              <>
                <p className="text-sm text-text-muted">
                  Vous avez {vehicles.length} voiture{vehicles.length > 1 ? "s" : ""} enregistrée
                  {vehicles.length > 1 ? "s" : ""}. Choisissez celle à laver avant de payer.
                </p>

                <div className="flex flex-col gap-2.5">
                  {vehicles.map((vehicle) => {
                    const isSelected = vehicle.id === selectedId;
                    return (
                      <button
                        type="button"
                        key={vehicle.id}
                        onClick={() => setSelectedId(vehicle.id)}
                        className="flex flex-row items-center gap-3 rounded-2xl border p-3.5 text-left"
                        style={{
                          borderWidth: isSelected ? 1.5 : 1,
                          borderColor: isSelected ? "#2563eb" : "#e1e8f5",
                          backgroundColor: isSelected ? "#dcebff" : "white",
                        }}
                      >
                        {vehicle.photo ? (
                          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl">
                            <Image src={vehicle.photo} alt={vehicle.name} fill className="object-cover" />
                          </div>
                        ) : (
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#dcebff]">
                            <span className="text-base font-bold text-action">
                              {vehicle.initials ?? vehicleInitials(vehicle.name)}
                            </span>
                          </div>
                        )}

                        <span className="flex-1 flex flex-col gap-0.5">
                          <span className="text-sm font-semibold text-secondary">{vehicle.name}</span>
                          <span className="text-xs text-text-muted">{vehicle.plate} · Auto</span>
                        </span>

                        {vehicle.isPrimary ? (
                          <span className="rounded-full bg-[#dbeafe] px-2 py-[3px] text-[11px] font-semibold text-action">
                            Principal
                          </span>
                        ) : null}

                        <span
                          className="flex items-center justify-center rounded-full"
                          style={{
                            width: 22,
                            height: 22,
                            borderWidth: 2,
                            borderColor: isSelected ? "#2563eb" : "#94a3b8",
                            backgroundColor: "white",
                          }}
                        >
                          {isSelected ? <span className="rounded-full bg-action" style={{ width: 11, height: 11 }} /> : null}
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
                  <span className="text-[13px] font-semibold text-action">+ Ajouter un autre véhicule</span>
                </button>
              </>
            )}

            <div className="flex flex-col gap-2.5 rounded-2xl border border-border-light bg-white p-4">
              <span className="text-sm font-semibold text-secondary">Votre réservation</span>
              <div className="flex flex-row items-center justify-between">
                <span className="text-sm text-text-muted">Services</span>
                <span className="text-sm font-semibold text-secondary">{services ?? "—"}</span>
              </div>
              <div className="flex flex-row items-center justify-between">
                <span className="text-sm text-text-muted">Date et heure</span>
                <span className="text-sm font-semibold text-secondary">{dateTime ?? "—"}</span>
              </div>
              <div className="flex flex-row items-center justify-between">
                <span className="text-sm text-text-muted">Total</span>
                <span className="text-sm font-bold text-action">{total ? formatFcfa(Number(total)) : "—"}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t" style={{ borderColor: "#e1e8f5", paddingLeft: "clamp(16px, 5vw, 20px)", paddingRight: "clamp(16px, 5vw, 20px)", paddingTop: 22, paddingBottom: safeBottom(24) }}>
          <div className="flex flex-row items-center justify-between pb-3">
            <span className="text-sm text-text-muted">Total</span>
            <span className="text-base font-bold text-action">{total ? formatFcfa(Number(total)) : "—"}</span>
          </div>
          <button
            type="button"
            disabled={!selectedId}
            onClick={handleContinue}
            className="flex w-full items-center justify-center rounded-[14px] py-4"
            style={{ backgroundColor: !selectedId ? "#93b4f2" : "#2563eb" }}
          >
            <span className="text-base font-semibold text-white">Continuer vers le paiement</span>
          </button>
          <button type="button" onClick={goBack} className="mt-3 flex w-full items-center justify-center active:opacity-70">
            <span className="text-sm font-semibold text-red-600">Annuler la réservation</span>
          </button>
        </div>
      </div>

      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={handleFileChange}
      />
      <input ref={libraryInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />

      <PhotoSourceSheet
        visible={sheetVisible}
        onClose={() => setSheetVisible(false)}
        onPickCamera={() => {
          setSheetVisible(false);
          cameraInputRef.current?.click();
        }}
        onPickLibrary={() => {
          setSheetVisible(false);
          libraryInputRef.current?.click();
        }}
      />

      <Toast message={message} />
    </>
  );
}

export default function VehicleScreen() {
  return (
    <Suspense fallback={null}>
      <VehicleScreenInner />
    </Suspense>
  );
}
