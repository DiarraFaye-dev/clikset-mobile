"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { deleteArchivedTicket, getArchivedTickets, type ArchivedTicket } from "@/lib/constants/archivedTickets";
import { formatFcfa } from "@/lib/constants/stations";
import { safeBottom, safeTop } from "@/lib/safe-area";
import { buildQuery } from "@/lib/nav";

const DEMO_TICKET: ArchivedTicket = {
  id: "demo-archived-1",
  stationName: "Pikine Centre",
  services: "Lavage complet",
  dateTime: "Sam. 14 nov. · 09:30",
  total: 5000,
  vehicle: "Audi Q8 · DK 3302 JK",
  reference: "SL-1114-0617",
  backupCode: "3190",
};

export default function ArchivedTicketsScreen() {
  const [tickets, setTickets] = useState<ArchivedTicket[]>(() => getArchivedTickets());
  const [demoDismissed, setDemoDismissed] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [justDeleted, setJustDeleted] = useState(false);

  useEffect(() => {
    setTickets(getArchivedTickets());
  }, []);

  const hasRealTickets = tickets.length > 0;
  const displayedTickets = hasRealTickets ? tickets : demoDismissed ? [] : [DEMO_TICKET];

  const confirmDelete = () => {
    if (!pendingDeleteId) return;
    if (pendingDeleteId === DEMO_TICKET.id) {
      setDemoDismissed(true);
    } else {
      deleteArchivedTicket(pendingDeleteId);
      setTickets(getArchivedTickets());
    }
    setPendingDeleteId(null);
    setJustDeleted(true);
    setTimeout(() => setJustDeleted(false), 2400);
  };

  return (
    <>
      <div className="flex min-h-dvh flex-1 flex-col bg-bg-light">
        <div className="flex flex-row items-center gap-3" style={{ paddingTop: safeTop(8), paddingLeft: "clamp(16px, 5vw, 20px)", paddingRight: "clamp(16px, 5vw, 20px)", paddingBottom: 8 }}>
          <Link
            href="/profile"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border-light bg-white active:opacity-80"
          >
            <ChevronLeft size={22} color="#0f1f3d" />
          </Link>
          <h1 className="flex-1 text-[clamp(18px,5vw,20px)] font-bold text-secondary">Tickets archivés</h1>
        </div>

        <div className="flex-1 overflow-y-auto" style={{ paddingLeft: "clamp(16px, 5vw, 20px)", paddingRight: "clamp(16px, 5vw, 20px)", paddingTop: 2, paddingBottom: 16 }}>
          <div className="flex flex-col gap-2.5">
            {justDeleted ? (
              <div className="rounded-2xl bg-[#dcfce7] px-3.5 py-2.5">
                <span className="text-[13px] font-semibold text-[#16a34a]">✓ Ticket supprimé</span>
              </div>
            ) : null}

            <p className="text-sm text-text-muted">
              {displayedTickets.length} ticket{displayedTickets.length > 1 ? "s" : ""} archivé
              {displayedTickets.length > 1 ? "s" : ""}
            </p>

            {displayedTickets.length === 0 ? (
              <div className="flex flex-col items-center gap-1.5 pt-16">
                <span className="text-[17px] font-bold text-secondary">Aucun ticket archivé</span>
                <p className="max-w-[280px] text-center text-[13px] text-text-muted">
                  Les tickets que vous archivez depuis « Mes réservations » apparaissent ici.
                </p>
              </div>
            ) : (
              displayedTickets.map((ticket) => (
                <div key={ticket.id} className="flex flex-col gap-2">
                  <Link
                    href={`/ticket${buildQuery({
                      stationName: ticket.stationName,
                      services: ticket.services,
                      dateTime: ticket.dateTime,
                      total: String(ticket.total),
                      vehicle: ticket.vehicle,
                      reference: ticket.reference,
                      backupCode: ticket.backupCode,
                    })}`}
                    className="flex flex-row items-center gap-2.5 rounded-2xl border border-border-light bg-white p-3.5"
                  >
                    <div className="min-w-0 flex-1 flex flex-col gap-0.5">
                      <span className="text-sm font-semibold text-secondary">{ticket.services}</span>
                      <span className="text-xs text-text-muted">
                        {ticket.stationName} · {ticket.dateTime}
                      </span>
                    </div>
                    <div className="flex flex-col items-end gap-1.5">
                      <span className="text-sm font-bold text-action">{formatFcfa(ticket.total)}</span>
                      <span className="rounded-[10px] bg-[#e1e8f5] px-2 py-0.5 text-[11px] font-medium text-text-muted">Archivé</span>
                    </div>
                  </Link>

                  <button
                    type="button"
                    onClick={() => setPendingDeleteId(ticket.id)}
                    className="flex items-center justify-end active:opacity-70"
                  >
                    <span className="text-[13px] font-semibold" style={{ color: "#d9442b" }}>
                      Supprimer
                    </span>
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {pendingDeleteId !== null ? (
        <div className="fixed inset-0 z-50" role="dialog" aria-modal>
          <div onClick={() => setPendingDeleteId(null)} className="absolute inset-0" style={{ backgroundColor: "#0f1f3d8c" }} />
          <div className="absolute inset-x-0 bottom-0">
            <div
              className="flex flex-col gap-3 bg-white px-[clamp(16px,5vw,20px)] pt-6"
              style={{ borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingBottom: safeBottom(28) }}
            >
              <h2 className="text-xl font-bold text-secondary">Supprimer ce ticket ?</h2>
              <p className="text-[13px] text-text-muted">
                Le QR code et le code de secours de ce lavage seront effacés de votre téléphone. Cette action est
                irréversible.
              </p>
              <button
                type="button"
                onClick={confirmDelete}
                className="flex items-center justify-center rounded-xl py-4 active:opacity-80"
                style={{ backgroundColor: "#d9442b" }}
              >
                <span className="text-[15px] font-semibold text-white">Supprimer définitivement</span>
              </button>
              <button
                type="button"
                onClick={() => setPendingDeleteId(null)}
                className="flex items-center justify-center rounded-xl border border-border-light bg-white py-4 active:opacity-80"
              >
                <span className="text-[15px] font-semibold text-action">Annuler</span>
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
