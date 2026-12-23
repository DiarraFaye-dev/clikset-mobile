"use client";

import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
import { safeBottom } from "@/lib/safe-area";

export default function InviteSentScreen() {
  const router = useRouter();

  return (
    <div className="flex min-h-dvh flex-1 flex-col bg-bg-light">
      <div className="flex flex-1 flex-col items-center justify-center gap-3" style={{ paddingLeft: "clamp(16px, 5vw, 20px)", paddingRight: "clamp(16px, 5vw, 20px)" }}>
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#dcfce7]">
          <Check size={48} color="#16a34a" strokeWidth={3} />
        </div>
        <h1 className="text-center text-[clamp(20px,6vw,24px)] font-bold text-secondary">Invitation envoyée</h1>
        <p className="text-center text-sm text-text-muted">
          Votre proche recevra le lien pour télécharger ClikSet et réserver son premier lavage.
        </p>
      </div>

      <div className="border-t" style={{ borderColor: "#e1e8f5", paddingLeft: "clamp(16px, 5vw, 20px)", paddingRight: "clamp(16px, 5vw, 20px)", paddingTop: 22, paddingBottom: safeBottom(24) }}>
        <button
          type="button"
          onClick={() => router.replace("/profile")}
          className="flex w-full items-center justify-center rounded-[14px] bg-action py-4 active:opacity-80"
        >
          <span className="text-base font-semibold text-white">Retour au profil</span>
        </button>
      </div>
    </div>
  );
}
