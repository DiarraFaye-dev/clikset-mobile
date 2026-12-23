"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronRight, CircleCheck, Calendar as IconCalendar, Pause, Play } from "lucide-react";
import { AppScreenLayout } from "@/components/AppScreenLayout";
import { Toast } from "@/components/Toast";
import { bookingActivityLabel, bookingToTicketParams, getBookings, type Booking } from "@/lib/constants/bookings";
import { getCurrentUserName } from "@/lib/constants/currentUser";
import { useToast } from "@/hooks/useToast";
import { buildQuery } from "@/lib/nav";
import homeHero from "../../assets/images/home-hero.png";

const DEFAULT_CITY = "Pikine, Dakar";

function initialsOf(firstName: string, lastName: string) {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
}

const CHECKLIST = [
  { title: "Compte créé", subtitle: "Votre numéro est vérifié", done: true },
  { title: "Ajouter votre véhicule", subtitle: "Voiture ou moto · 1 minute", done: false },
  { title: "Réserver votre premier lavage", subtitle: "Choisissez une station proche", done: false },
];

const RECENT_ACTIVITY = [
  {
    title: "Lavage complet",
    subtitle: "Station Pikine Centre · 14 nov.",
    price: "5 000 F",
    ticket: {
      stationName: "Pikine Centre",
      services: "Lavage complet",
      dateTime: "Sam. 14 nov. · 09:30",
      total: "5000",
      vehicle: "Audi Q8 · DK 3302 JK",
      reference: "SL-1114-0617",
      backupCode: "3190",
    },
  },
  {
    title: "Lavage moto",
    subtitle: "Station Thiaroye Route · 7 nov.",
    price: "1 500 F",
    ticket: {
      stationName: "Thiaroye Route",
      services: "Lavage moto",
      dateTime: "Sam. 7 nov. · 16:00",
      total: "1500",
      vehicle: "Honda PCX · DK 4410 AB",
      reference: "OM-70214",
      backupCode: "6042",
    },
  },
  {
    title: "Lavage extérieur",
    subtitle: "Station Rufisque Marché · 31 oct.",
    price: "3 000 F",
    ticket: {
      stationName: "Rufisque Marché",
      services: "Lavage extérieur",
      dateTime: "Sam. 31 oct. · 11:00",
      total: "3000",
      vehicle: "Audi Q8 · DK 3302 JK",
      reference: "ESP-91837",
      backupCode: "2715",
    },
  },
];

function HomeScreenInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const accountType = searchParams.get("accountType");
  const { message, showToast } = useToast();
  const [{ firstName, lastName }, setUserName] = useState(() => getCurrentUserName());
  const [bookings, setBookings] = useState(() => getBookings());
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [durationLabel, setDurationLabel] = useState("14\u00A0s");

  useEffect(() => {
    setUserName(getCurrentUserName());
    setBookings(getBookings());
  }, []);

  function toggleGuideAudio() {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play().catch(() => showToast("Impossible de lire le guide audio"));
    }
  }

  const isReturning = accountType === "returning";
  const hasBookings = bookings.length > 0;
  const showActivity = isReturning || hasBookings;
  const activityItems = hasBookings
    ? bookings.map((booking: Booking) => ({ ...bookingActivityLabel(booking), ticket: bookingToTicketParams(booking) }))
    : RECENT_ACTIVITY;

  return (
    <>
      <AppScreenLayout active="home" onPlaceholder={showToast}>
        <div className="flex flex-col gap-4">
          <div className="flex flex-row items-center gap-3">
            <div className="min-w-0 flex-1">
              <h1 className="text-[22px] font-bold text-secondary">
                {showActivity ? "Bonjour" : "Bienvenue"}, {firstName}
              </h1>
              <p className="text-[13px] text-text-muted">{DEFAULT_CITY}</p>
            </div>
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-action">
              <span className="text-[14px] font-bold text-white">{initialsOf(firstName, lastName)}</span>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[20px]">
            <Image src={homeHero} alt="" fill className="object-cover" />
            <div className="absolute inset-0 bg-[#1a2843bd]" />

            <div className="relative flex flex-col gap-2.5 p-5">
              {showActivity ? (
                <>
                  <span className="text-[11px] font-semibold text-[#bfdbfe]">MON ABONNEMENT</span>
                  <span className="text-2xl font-bold text-white">Pass Auto</span>
                  <span className="text-[13px] text-[#dcebff]">2 lavages restants ce mois-ci</span>
                  <div className="h-2 w-full overflow-hidden rounded-[4px] bg-action">
                    <div className="h-full w-[48%] bg-white" />
                  </div>

                  <button
                    type="button"
                    onClick={() => router.push("/stations")}
                    className="mt-0.5 flex flex-row items-center justify-center gap-2.5 rounded-[14px] bg-action px-5 py-[17px] active:opacity-80"
                    style={{ boxShadow: "0 4px 12px rgba(0,0,0,0.2)" }}
                  >
                    <IconCalendar size={22} color="white" />
                    <span className="text-[17px] font-bold text-white">Réserver un lavage</span>
                  </button>
                </>
              ) : (
                <>
                  <span className="text-[11px] font-semibold text-[#bfdbfe]">VOTRE PREMIER LAVAGE</span>
                  <span className="text-2xl font-bold text-white">Bienvenue sur ClikSet</span>
                  <span className="text-[13px] text-[#dcebff]">Réservez en 3 étapes : station, service, créneau</span>

                  <button
                    type="button"
                    onClick={() => router.push("/stations")}
                    className="mt-0.5 flex flex-row items-center justify-center gap-2.5 rounded-[14px] bg-action px-5 py-[17px] active:opacity-80"
                    style={{ boxShadow: "0 4px 12px rgba(0,0,0,0.2)" }}
                  >
                    <IconCalendar size={22} color="white" />
                    <span className="text-[17px] font-bold text-white">Réserver mon premier lavage</span>
                  </button>
                </>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={toggleGuideAudio}
            className="flex w-full flex-row items-center gap-3 rounded-2xl border border-border-light bg-white px-4 py-3.5"
          >
            <audio
              ref={audioRef}
              src="/audio/guide-wolof.m4a"
              preload="metadata"
              onLoadedMetadata={(e) => {
                const seconds = Math.round(e.currentTarget.duration);
                if (Number.isFinite(seconds)) setDurationLabel(`${seconds}\u00A0s`);
              }}
              onTimeUpdate={(e) => {
                const { currentTime, duration } = e.currentTarget;
                if (Number.isFinite(duration) && duration > 0) setProgress(currentTime / duration);
              }}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={() => {
                setIsPlaying(false);
                setProgress(0);
              }}
              onError={() => showToast("Guide audio indisponible")}
            />
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-action">
              {isPlaying ? <Pause size={18} color="white" fill="white" /> : <Play size={18} color="white" fill="white" />}
            </div>
            <div className="min-w-0 flex-1 text-left">
              <span className="block text-[15px] font-semibold text-secondary">Comment réserver ?</span>
              <span className="mt-0.5 block text-xs text-text-muted">Écoute le guide en wolof · {durationLabel}</span>
              <div className="mt-2 h-1.5 w-full rounded-[3px] bg-[#dbeafe]">
                <div
                  className="h-full rounded-[3px] bg-action transition-[width] duration-150"
                  style={{
                    width: `${Math.min(100, Math.max(Number.isFinite(progress) ? progress * 100 : 0, isPlaying || progress > 0 ? 2 : 0))}%`,
                  }}
                />
              </div>
            </div>
            <span className="shrink-0 rounded-full bg-[#dbeafe] px-2 py-1 text-[10px] text-action">WOLOF</span>
          </button>

          {showActivity ? (
            <>
              <h2 className="text-[15px] font-semibold text-secondary">Activité récente</h2>
              <div className="overflow-hidden rounded-2xl border border-border-light bg-white px-4">
                {activityItems.map((item, index) => (
                  <Link
                    key={`${item.title}-${index}`}
                    href={`/ticket${buildQuery(item.ticket)}`}
                    className={`flex w-full flex-row items-center justify-between gap-2 py-3 active:opacity-70 ${
                      index > 0 ? "border-t border-border-light" : ""
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="block text-[15px] font-medium text-secondary">{item.title}</span>
                      <span className="mt-0.5 block text-xs text-text-muted">{item.subtitle}</span>
                    </div>
                    <span className="shrink-0 text-[15px] font-semibold text-action">{item.price}</span>
                  </Link>
                ))}
              </div>
            </>
          ) : (
            <>
              <h2 className="text-[15px] font-semibold text-secondary">Pour bien démarrer</h2>
              <div className="overflow-hidden rounded-2xl border border-border-light bg-white px-4">
                {CHECKLIST.map((item, index) => (
                  <button
                    type="button"
                    key={item.title}
                    disabled={item.done}
                    onClick={() => {
                      if (item.title === "Réserver votre premier lavage") return router.push("/stations");
                      if (item.title === "Ajouter votre véhicule") return router.push("/profile/vehicles/add");
                      return showToast(`Écran "${item.title}" à venir`);
                    }}
                    className={`flex w-full flex-row items-center justify-between gap-2 py-3 text-left ${
                      index > 0 ? "border-t border-border-light" : ""
                    }`}
                  >
                    <div className="min-w-0">
                      <span
                        className={`block font-medium text-secondary ${
                          item.title === "Réserver votre premier lavage" ? "text-[13px]" : "text-[15px]"
                        }`}
                      >
                        {item.title}
                      </span>
                      <span className="mt-0.5 block text-xs text-text-muted">{item.subtitle}</span>
                    </div>
                    {item.done ? (
                      <span className="flex shrink-0 flex-row items-center gap-1">
                        <CircleCheck size={18} color="#16a34a" fill="#16a34a" />
                        <span className="text-sm font-bold text-green-600">Fait</span>
                      </span>
                    ) : (
                      <span className="flex shrink-0 flex-row items-center gap-1">
                        <span className="text-sm font-bold text-action">À faire</span>
                        <ChevronRight size={16} color="#2563eb" />
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </AppScreenLayout>

      <Toast message={message} />
    </>
  );
}

export default function HomeScreen() {
  return (
    <Suspense fallback={null}>
      <HomeScreenInner />
    </Suspense>
  );
}
