"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Car,
  ChevronRight,
  CreditCard,
  Globe,
  HelpCircle,
  LogOut,
  Share2,
  Ticket,
} from "lucide-react";
import { AppScreenLayout } from "@/components/AppScreenLayout";
import { Toast } from "@/components/Toast";
import { CURRENT_USER_PHONE_DISPLAY, getCurrentUserName } from "@/lib/constants/currentUser";
import { formatFcfa } from "@/lib/constants/stations";
import { useToast } from "@/hooks/useToast";

const ACTIVE_PLAN = { name: "Pass Auto", washes: 4, used: 2, renewal: "15 déc.", price: 10000 };

function initialsOf(firstName: string, lastName: string) {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
}

type MenuItem = {
  key: string;
  label: string;
  icon: (color: string) => ReactNode;
  onPress: () => void;
};

export default function ProfileScreen() {
  const router = useRouter();
  const { message, showToast } = useToast();
  const [{ firstName, lastName }, setUserName] = useState(() => getCurrentUserName());

  useEffect(() => {
    setUserName(getCurrentUserName());
  }, []);

  const menuItems: MenuItem[] = [
    {
      key: "subscriptions",
      label: "Mes abonnements",
      icon: (color) => <CreditCard size={20} color={color} />,
      onPress: () => router.push("/profile/subscriptions"),
    },
    {
      key: "vehicles",
      label: "Mes véhicules",
      icon: (color) => <Car size={20} color={color} />,
      onPress: () => router.push("/profile/vehicles"),
    },
    {
      key: "invite",
      label: "Inviter un proche",
      icon: (color) => <Share2 size={20} color={color} />,
      onPress: () => router.push("/profile/invite"),
    },
    {
      key: "archived",
      label: "Tickets archivés",
      icon: (color) => <Ticket size={20} color={color} />,
      onPress: () => router.push("/profile/archived"),
    },
    {
      key: "language",
      label: "Langue : Français",
      icon: (color) => <Globe size={20} color={color} />,
      onPress: () => showToast('Écran "Langue" à venir'),
    },
    {
      key: "help",
      label: "Aide et contact",
      icon: (color) => <HelpCircle size={20} color={color} />,
      onPress: () => showToast('Écran "Aide et contact" à venir'),
    },
  ];

  return (
    <>
      <AppScreenLayout active="profile" onPlaceholder={showToast}>
        <div className="flex flex-col gap-4">
          <div className="flex flex-row items-center gap-3">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-action">
              <span className="text-base font-bold text-white">{initialsOf(firstName, lastName)}</span>
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="text-[18px] font-bold text-secondary">
                {firstName} {lastName}
              </h1>
              <p className="text-[13px] text-text-muted">{CURRENT_USER_PHONE_DISPLAY}</p>
            </div>
          </div>

          <div className="flex flex-col gap-3 rounded-2xl bg-[#0f1f3d] p-4">
            <span className="text-[11px] font-semibold text-[#bfdbfe]">ABONNEMENT ACTIF</span>
            <span className="text-xl font-bold text-white">
              {ACTIVE_PLAN.name} · {ACTIVE_PLAN.washes} lavages/mois
            </span>
            <span className="text-[13px] text-[#dcebff]">
              {ACTIVE_PLAN.used} / {ACTIVE_PLAN.washes} lavages utilisés
            </span>
            <div className="h-2 w-full overflow-hidden rounded-[4px] bg-action">
              <div className="h-full bg-white" style={{ width: `${(ACTIVE_PLAN.used / ACTIVE_PLAN.washes) * 100}%` }} />
            </div>
            <span className="text-[12px] text-[#dcebff]">
              Renouvellement le {ACTIVE_PLAN.renewal} · {formatFcfa(ACTIVE_PLAN.price)}
            </span>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border-light bg-white px-4">
            {menuItems.map((item, index) => (
              <button
                type="button"
                key={item.key}
                onClick={item.onPress}
                className={`flex w-full flex-row items-center gap-3 py-3.5 text-left ${
                  index > 0 ? "border-t border-border-light" : ""
                }`}
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#dbeafe]">
                  {item.icon("#2563eb")}
                </div>
                <span className="flex-1 text-[15px] font-medium text-secondary">{item.label}</span>
                <ChevronRight size={18} color="#94a3b8" />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => router.replace("/login")}
            className="flex w-full flex-row items-center justify-center gap-2 rounded-2xl border border-red-200 bg-white py-3.5 active:opacity-80"
          >
            <LogOut size={18} color="#dc2626" />
            <span className="text-[15px] font-semibold text-red-600">Se déconnecter</span>
          </button>
        </div>
      </AppScreenLayout>

      <Toast message={message} />
    </>
  );
}
