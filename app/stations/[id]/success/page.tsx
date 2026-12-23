"use client";

import { Suspense, useEffect, useRef } from "react";
import Image from "next/image";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { BigCheckIcon } from "@/components/icons";
import { addBooking } from "@/lib/constants/bookings";
import { formatFcfa, getStationById } from "@/lib/constants/stations";
import { safeBottom, safeTop } from "@/lib/safe-area";
import { buildQuery } from "@/lib/nav";
import appIcon from "../../../../assets/images/notification-icon.png";

function SuccessScreenInner() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const searchParams = useSearchParams();
  const total = searchParams.get("total");
  const method = searchParams.get("method");
  const dateTime = searchParams.get("dateTime");
  const services = searchParams.get("services");
  const vehicle = searchParams.get("vehicle");
  const reference = searchParams.get("reference");
  const backupCode = searchParams.get("backupCode");

  const totalAmount = Number(total ?? 0);
  const [datePart, timePart] = (dateTime ?? "").split(" · ");

  const recordedRef = useRef(false);
  useEffect(() => {
    if (recordedRef.current) return;
    recordedRef.current = true;
    const station = getStationById(params.id);
    addBooking({
      stationId: params.id,
      stationName: station?.name ?? "—",
      services: services || "—",
      dateTime: dateTime ?? "",
      total: totalAmount,
      vehicle: vehicle ?? "",
      reference: reference ?? "",
      backupCode: backupCode ?? "",
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const goToQr = () =>
    router.push(
      `/stations/${params.id}/qr${buildQuery({
        total: total ?? "0",
        method: method ?? "",
        dateTime: dateTime ?? "",
        services: services ?? "",
        vehicle: vehicle ?? "",
        reference: reference ?? "",
        backupCode: backupCode ?? "",
      })}`,
    );

  return (
    <div className="flex min-h-dvh flex-1 flex-col bg-bg-light">
      <div className="flex-1 flex flex-col gap-4" style={{ paddingLeft: 20, paddingRight: 20, paddingTop: safeTop(16) }}>
        <div
          className="flex flex-row gap-3 rounded-[18px] border border-border-light bg-white px-3.5 py-3"
          style={{ boxShadow: "0 6px 16px rgba(0,0,0,0.12)" }}
        >
          <Image src={appIcon} alt="" width={30} height={30} className="rounded-[7.5px] object-cover" />
          <div className="min-w-0 flex-1 flex flex-col gap-0.5">
            <div className="flex flex-row items-center gap-1.5">
              <span className="flex-1 text-[11px] font-semibold text-text-muted">CLIKSET</span>
              <span className="text-[11px] text-placeholder">maintenant</span>
            </div>
            <span className="text-sm font-bold text-secondary">Paiement reçu · {formatFcfa(totalAmount)}</span>
            <span className="text-[13px] text-text-muted">
              {datePart && timePart
                ? `Votre réservation du ${datePart} à ${timePart} est confirmée.`
                : "Votre réservation est confirmée."}
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center gap-3">
          <div className="flex h-[88px] w-[88px] items-center justify-center rounded-full bg-[#16a34a]">
            <BigCheckIcon />
          </div>
          <h1 className="text-center text-2xl font-bold text-secondary">Paiement réussi</h1>
          <p className="text-center text-sm text-text-muted">Un reçu vous a été envoyé par SMS.</p>

          <div className="flex w-full flex-col gap-2.5 rounded-2xl border border-border-light bg-white p-4">
            <div className="flex flex-row items-center gap-2">
              <span className="flex-1 text-sm text-text-muted">Moyen de paiement</span>
              <span className="text-sm font-semibold text-secondary">{method || "—"}</span>
            </div>
            <div className="h-px bg-border-light" />
            <div className="flex flex-row items-center gap-2">
              <span className="flex-1 text-sm text-text-muted">Référence</span>
              <span className="text-sm font-semibold text-secondary">{reference || "—"}</span>
            </div>
            <div className="h-px bg-border-light" />
            <div className="flex flex-row items-center gap-2">
              <span className="flex-1 text-sm text-text-muted">Montant</span>
              <span className="text-sm font-bold text-action">{formatFcfa(totalAmount)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t" style={{ borderColor: "#e1e8f5", paddingLeft: 20, paddingRight: 20, paddingTop: 16, paddingBottom: safeBottom(20) }}>
        <button type="button" onClick={goToQr} className="flex w-full items-center justify-center rounded-[14px] bg-action py-4">
          <span className="text-base font-semibold text-white">Voir mon QR de réservation</span>
        </button>
      </div>
    </div>
  );
}

export default function SuccessScreen() {
  return (
    <Suspense fallback={null}>
      <SuccessScreenInner />
    </Suspense>
  );
}
