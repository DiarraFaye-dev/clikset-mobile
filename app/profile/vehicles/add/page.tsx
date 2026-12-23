"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ChevronLeft, Camera, Car } from "lucide-react";
import { PhotoSourceSheet } from "@/components/PhotoSourceSheet";
import { Toast } from "@/components/Toast";
import { addVehicle, VEHICLE_TYPE_LABEL, type VehicleType } from "@/lib/constants/vehicles";
import { useToast } from "@/hooks/useToast";
import { safeBottom, safeTop } from "@/lib/safe-area";

const TYPES: VehicleType[] = ["moto", "auto", "minibus"];

export default function AddVehicleScreen() {
  const router = useRouter();
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [type, setType] = useState<VehicleType | null>(null);
  const [name, setName] = useState("");
  const [plate, setPlate] = useState("");
  const [sheetVisible, setSheetVisible] = useState(false);
  const { message, showToast } = useToast();

  const cameraInputRef = useRef<HTMLInputElement>(null);
  const libraryInputRef = useRef<HTMLInputElement>(null);

  const goBack = () => router.back();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    try {
      setPhotoUri(URL.createObjectURL(file));
    } catch {
      showToast("Impossible de charger la photo, réessayez");
    }
  };

  const canSave = type !== null && name.trim().length > 0 && plate.trim().length > 0;

  const handleSave = () => {
    if (!canSave || !type) return;
    addVehicle({ name: name.trim(), plate: plate.trim(), type, photo: photoUri ?? undefined });
    router.back();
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
          <h1 className="flex-1 text-[clamp(18px,5vw,20px)] font-bold text-secondary">Ajouter un véhicule</h1>
        </div>

        <div className="flex-1 overflow-y-auto" style={{ paddingLeft: "clamp(16px, 5vw, 20px)", paddingRight: "clamp(16px, 5vw, 20px)", paddingTop: 10, paddingBottom: 16 }}>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-secondary">Photo du véhicule</span>
              <div
                className="relative flex items-center justify-center overflow-hidden rounded-2xl border border-dashed"
                style={{ height: 150, borderColor: "#c7d4e8", backgroundColor: "#eaf0fb" }}
              >
                {photoUri ? (
                  <Image src={photoUri} alt="" fill className="object-cover" unoptimized />
                ) : (
                  <div className="flex flex-col items-center gap-1.5">
                    <Car size={28} color="#93b4f2" />
                    <span className="text-xs text-text-muted">Aucune photo ajoutée</span>
                  </div>
                )}
                <div className={photoUri ? "absolute inset-0 flex items-center justify-center" : "mt-3"}>
                  <button
                    type="button"
                    onClick={() => setSheetVisible(true)}
                    className="flex flex-row items-center gap-2 rounded-full bg-white px-4 py-2.5 active:opacity-80"
                    style={photoUri ? { boxShadow: "0 2px 6px rgba(0,0,0,0.15)" } : undefined}
                  >
                    <Camera size={16} color="#0f1f3d" />
                    <span className="text-[13px] font-semibold text-secondary">
                      {photoUri ? "Changer la photo" : "Ajouter une photo"}
                    </span>
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-secondary">Type de véhicule</span>
              <div className="flex flex-row gap-2">
                {TYPES.map((item) => {
                  const isSelected = item === type;
                  return (
                    <button
                      type="button"
                      key={item}
                      onClick={() => setType(item)}
                      className="flex flex-1 items-center justify-center rounded-xl py-3"
                      style={{
                        backgroundColor: isSelected ? "#dbeafe" : "white",
                        borderWidth: isSelected ? 1.5 : 1,
                        borderColor: isSelected ? "#2563eb" : "#e1e8f5",
                      }}
                    >
                      <span className="text-sm font-semibold" style={{ color: isSelected ? "#2563eb" : "#5b6b82" }}>
                        {VEHICLE_TYPE_LABEL[item]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-secondary">Marque et modèle</span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex. Mercedes Sprinter"
                className="rounded-xl border border-border-light bg-white px-4 py-3.5 text-[15px] text-secondary placeholder:text-placeholder outline-none"
              />
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-secondary">Plaque d&rsquo;immatriculation</span>
              <input
                value={plate}
                onChange={(e) => setPlate(e.target.value.toUpperCase())}
                placeholder="Ex. DK 5521 EF"
                className="rounded-xl border border-border-light bg-white px-4 py-3.5 text-[15px] text-secondary placeholder:text-placeholder outline-none"
              />
            </div>
          </div>
        </div>

        <div className="border-t" style={{ borderColor: "#e1e8f5", paddingLeft: "clamp(16px, 5vw, 20px)", paddingRight: "clamp(16px, 5vw, 20px)", paddingTop: 22, paddingBottom: safeBottom(24) }}>
          <button
            type="button"
            disabled={!canSave}
            onClick={handleSave}
            className="flex w-full items-center justify-center rounded-[14px] py-4"
            style={{ backgroundColor: !canSave ? "#93b4f2" : "#2563eb" }}
          >
            <span className="text-base font-semibold text-white">Enregistrer le véhicule</span>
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
