import type { StaticImageData } from "next/image";
import vehicleAudiQ8 from "../../assets/images/vehicle-audi-q8.png";
import vehicleHondaPcx from "../../assets/images/vehicle-honda-pcx.png";
import vehicleToyotaHiace from "../../assets/images/vehicle-toyota-hiace.png";

const vehiclePhotos = {
  audiQ8: vehicleAudiQ8,
  hondaPcx: vehicleHondaPcx,
  toyotaHiace: vehicleToyotaHiace,
};

export type VehicleType = "moto" | "auto" | "minibus";

export type Vehicle = {
  id: string;
  name: string;
  plate: string;
  type: VehicleType;
  photo?: StaticImageData | string;
  initials?: string;
  isPrimary?: boolean;
};

export const VEHICLE_TYPE_LABEL: Record<VehicleType, string> = {
  moto: "Moto",
  auto: "Auto",
  minibus: "Minibus",
};

export const VEHICLES: Vehicle[] = [
  {
    id: "audi-q8",
    name: "Audi Q8",
    plate: "DK 3302 JK",
    type: "auto",
    photo: vehiclePhotos.audiQ8,
    isPrimary: true,
  },
  {
    id: "honda-pcx",
    name: "Honda PCX",
    plate: "DK 4410 AB",
    type: "moto",
    photo: vehiclePhotos.hondaPcx,
  },
  {
    id: "toyota-hiace",
    name: "Toyota Hiace",
    plate: "DK 1180 CD",
    type: "minibus",
    photo: vehiclePhotos.toyotaHiace,
  },
];

export function resetVehicles() {
  VEHICLES.length = 0;
}

export function getVehicleById(id: string | undefined) {
  return VEHICLES.find((vehicle) => vehicle.id === id);
}

export function vehicleInitials(name: string) {
  const parts = name.trim().split(/\s+/);
  return parts
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function addVehicleFromPhoto(photoUri: string) {
  const id = `vehicle-${Date.now()}`;
  VEHICLES.push({
    id,
    name: `Véhicule ${VEHICLES.length + 1}`,
    plate: "—",
    type: "auto",
    photo: photoUri,
  });
  return id;
}

export function addVehicle(vehicle: {
  name: string;
  plate: string;
  type: VehicleType;
  photo?: string;
}) {
  const id = `vehicle-${Date.now()}`;
  VEHICLES.push({
    id,
    name: vehicle.name,
    plate: vehicle.plate,
    type: vehicle.type,
    photo: vehicle.photo,
  });
  return id;
}
