import type { StaticImageData } from "next/image";
import station1 from "../../assets/images/station-1.png";
import station2 from "../../assets/images/station-2.png";
import station3 from "../../assets/images/station-3.png";
import station4 from "../../assets/images/station-4.png";

const stationPhotos = {
  avenir: station1,
  thiaroye: station2,
  rufisque: station3,
  keurMassar: station4,
};

export type Availability = "available" | "busy";

export type Station = {
  id: string;
  name: string;
  photo: StaticImageData;
  availability: Availability;
  distanceKm: string;
  waitMinutes: string;
  priceFrom: string;
  rating: string;
};

export const STATIONS: Station[] = [
  {
    id: "avenir",
    name: "Avenir Lavage",
    photo: stationPhotos.avenir,
    availability: "available",
    distanceKm: "1,2 km",
    waitMinutes: "Attente ~15 min",
    priceFrom: "À partir de 1 500 F",
    rating: "4,6",
  },
  {
    id: "thiaroye",
    name: "Station Thiaroye Route",
    photo: stationPhotos.thiaroye,
    availability: "busy",
    distanceKm: "2,8 km",
    waitMinutes: "Attente ~45 min",
    priceFrom: "À partir de 1 500 F",
    rating: "4,2",
  },
  {
    id: "rufisque",
    name: "Station Rufisque Marché",
    photo: stationPhotos.rufisque,
    availability: "available",
    distanceKm: "4,1 km",
    waitMinutes: "Attente ~10 min",
    priceFrom: "À partir de 2 000 F",
    rating: "4,4",
  },
  {
    id: "keurMassar",
    name: "Station Keur Massar Express",
    photo: stationPhotos.keurMassar,
    availability: "available",
    distanceKm: "6,3 km",
    waitMinutes: "Attente ~20 min",
    priceFrom: "À partir de 2 000 F",
    rating: "4,3",
  },
];

export const AVAILABILITY_LABEL: Record<Availability, string> = {
  available: "Disponible",
  busy: "Affluence",
};

export function getStationById(id: string | undefined) {
  return STATIONS.find((station) => station.id === id);
}

// Only the Avenir Lavage mockup included opening hours, review count and a
// tariff list — the other stations reuse this same simulated data (no
// backend yet) until their own mockups are provided.
export const STATION_REVIEW_COUNT = 128;
export const STATION_OPENING_HOURS = "Ouvert 7h – 21h";
export const STATION_CITY = "Pikine, Dakar";

export type ServiceId = "exterior" | "interior" | "vacuum" | "complete";

export const SERVICES: { id: ServiceId; name: string; price: number; detail?: string }[] = [
  { id: "exterior", name: "Lavage extérieur", detail: "Environ 20 min", price: 3000 },
  { id: "complete", name: "Lavage complet", detail: "Extérieur + intérieur + aspirateur", price: 5000 },
  { id: "interior", name: "Lavage intérieur", detail: "Environ 25 min", price: 2500 },
  { id: "vacuum", name: "Aspirateur", detail: "Sol, sièges, coffre", price: 1000 },
];

export function formatFcfa(amount: number) {
  return `${amount.toLocaleString("fr-FR")} F`;
}

const ADD_ON_TOTAL = SERVICES.filter((service) => service.id !== "complete").reduce(
  (sum, service) => sum + service.price,
  0,
);
const COMPLETE_PRICE = SERVICES.find((service) => service.id === "complete")!.price;
export const COMPLETE_SAVINGS = ADD_ON_TOTAL - COMPLETE_PRICE;

export const DATES = [
  { id: "mon7", label: "Lun", day: "7", fullLabel: "Lun 7 déc." },
  { id: "tue8", label: "Mar", day: "8", fullLabel: "Mar 8 déc." },
  { id: "wed9", label: "Mer", day: "9", fullLabel: "Mer 9 déc." },
  { id: "thu10", label: "Jeu", day: "10", fullLabel: "Jeu 10 déc." },
];

export const SERVICE_SHORT_LABEL: Record<ServiceId, string> = {
  exterior: "Extérieur",
  interior: "Intérieur",
  vacuum: "Aspirateur",
  complete: "Lavage complet",
};

export const TIME_SLOTS = [
  { id: "09:00", available: true },
  { id: "09:30", available: true },
  { id: "10:00", available: true },
  { id: "10:30", available: true },
  { id: "11:00", available: false },
  { id: "11:30", available: true },
];

export const COMPLETE_INCLUDES = [
  { name: "Lavage extérieur", detail: "Carrosserie, jantes, vitres", price: 3000 },
  { name: "Lavage intérieur", detail: "Sièges, tableau de bord, portières", price: 2500 },
  { name: "Aspirateur", detail: "Sol, sièges, coffre", price: 1000 },
  { name: "Finition", detail: "Séchage et brillant pneus", price: 0 },
];
