"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AppScreenLayout } from "@/components/AppScreenLayout";
import { Toast } from "@/components/Toast";
import { bookingToTicketParams, getBookings, type Booking } from "@/lib/constants/bookings";
import { formatFcfa } from "@/lib/constants/stations";
import { useToast } from "@/hooks/useToast";
import { buildQuery } from "@/lib/nav";

type DemoReservation = {
  id: string;
  title: string;
  subtitle: string;
  price: string;
  status: "confirmed" | "completed";
  ticket: {
    stationName: string;
    services: string;
    dateTime: string;
    total: string;
    vehicle: string;
    reference: string;
    backupCode: string;
  };
};

const DEMO_RESERVATIONS: DemoReservation[] = [
  {
    id: "demo-1",
    title: "Extérieur + Aspirateur",
    subtitle: "Avenir Lavage · Lun 7 déc. · 10:00",
    price: "4 000 F",
    status: "confirmed",
    ticket: {
      stationName: "Avenir Lavage",
      services: "Extérieur + Aspirateur",
      dateTime: "Lun 7 déc. · 10:00",
      total: "4000",
      vehicle: "Audi Q8 · DK 3302 JK",
      reference: "WV-48213",
      backupCode: "5521",
    },
  },
  {
    id: "demo-2",
    title: "Lavage complet",
    subtitle: "Pikine Centre · Sam. 14 nov.",
    price: "5 000 F",
    status: "completed",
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
    id: "demo-3",
    title: "Lavage moto",
    subtitle: "Thiaroye Route · Sam. 7 nov.",
    price: "1 500 F",
    status: "completed",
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
    id: "demo-4",
    title: "Lavage extérieur",
    subtitle: "Rufisque Marché · Sam. 31 oct.",
    price: "3 000 F",
    status: "completed",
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

function statusBadge(status: "confirmed" | "completed") {
  if (status === "confirmed") {
    return { label: "Confirmée", bg: "#dcfce7", color: "#16a34a" };
  }
  return { label: "Terminé", bg: "#e1e8f5", color: "#5b6b82" };
}

export default function ReservationsScreen() {
  const { message, showToast } = useToast();
  const [bookings, setBookings] = useState<Booking[]>(() => getBookings());

  useEffect(() => {
    setBookings(getBookings());
  }, []);

  const hasBookings = bookings.length > 0;

  return (
    <>
      <AppScreenLayout active="home" onPlaceholder={showToast}>
        <div className="flex flex-col gap-3">
          <h1 className="text-[26px] font-bold text-secondary">Mes réservations</h1>
          <p className="text-sm text-text-muted">
            Toutes mes réservations · {hasBookings ? bookings.length : DEMO_RESERVATIONS.length}
          </p>

          <div className="flex flex-col gap-2.5">
            {hasBookings
              ? bookings.map((booking) => {
                  const badge = statusBadge(booking.status);
                  const href =
                    booking.status === "confirmed"
                      ? `/stations/${booking.stationId}/qr${buildQuery({
                          total: String(booking.total),
                          dateTime: booking.dateTime,
                          services: booking.services,
                          vehicle: booking.vehicle,
                          reference: booking.reference,
                          backupCode: booking.backupCode,
                        })}`
                      : `/ticket${buildQuery(bookingToTicketParams(booking))}`;
                  return (
                    <Link
                      key={booking.id}
                      href={href}
                      className="flex flex-row items-center gap-2.5 rounded-2xl border border-border-light bg-white p-3.5"
                    >
                      <div className="min-w-0 flex-1 flex flex-col gap-0.5">
                        <span className="text-sm font-semibold text-secondary">{booking.services}</span>
                        <span className="text-xs text-text-muted">
                          {booking.stationName} · {booking.dateTime}
                        </span>
                      </div>
                      <div className="flex flex-col items-end gap-1.5">
                        <span className="text-sm font-bold text-action">{formatFcfa(booking.total)}</span>
                        <span className="rounded-[10px] px-2 py-0.5 text-[11px] font-medium" style={{ backgroundColor: badge.bg, color: badge.color }}>
                          {badge.label}
                        </span>
                      </div>
                    </Link>
                  );
                })
              : DEMO_RESERVATIONS.map((item) => {
                  const badge = statusBadge(item.status);
                  const href =
                    item.status === "confirmed"
                      ? `/stations/avenir/qr${buildQuery({
                          total: item.ticket.total,
                          dateTime: item.ticket.dateTime,
                          services: item.ticket.services,
                          vehicle: item.ticket.vehicle,
                          reference: item.ticket.reference,
                          backupCode: item.ticket.backupCode,
                        })}`
                      : `/ticket${buildQuery(item.ticket)}`;
                  return (
                    <Link
                      key={item.id}
                      href={href}
                      className="flex flex-row items-center gap-2.5 rounded-2xl border border-border-light bg-white p-3.5"
                    >
                      <div className="min-w-0 flex-1 flex flex-col gap-0.5">
                        <span className="text-sm font-semibold text-secondary">{item.title}</span>
                        <span className="text-xs text-text-muted">{item.subtitle}</span>
                      </div>
                      <div className="flex flex-col items-end gap-1.5">
                        <span className="text-sm font-bold text-action">{item.price}</span>
                        <span className="rounded-[10px] px-2 py-0.5 text-[11px] font-medium" style={{ backgroundColor: badge.bg, color: badge.color }}>
                          {badge.label}
                        </span>
                      </div>
                    </Link>
                  );
                })}
          </div>

          <div className="rounded-2xl bg-[#dcfce7] p-3.5">
            <p className="text-xs font-medium text-[#16a34a]">
              ✓ Votre QR code et votre code de secours sont enregistrés sur votre téléphone : ils restent accessibles
              sans connexion Internet.
            </p>
          </div>

          <Link href="/stations" className="flex items-center justify-center rounded-xl bg-action py-4 active:opacity-80">
            <span className="text-[15px] font-semibold text-white">Nouvelle réservation</span>
          </Link>
        </div>
      </AppScreenLayout>

      <Toast message={message} />
    </>
  );
}
