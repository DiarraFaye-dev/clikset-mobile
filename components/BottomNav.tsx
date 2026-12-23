"use client";

import { useRouter } from "next/navigation";
import { safeBottom } from "@/lib/safe-area";

type NavTab = "home" | "bookings" | "subscription" | "profile";

type BottomNavProps = {
  active: NavTab;
  onPlaceholder: (label: string) => void;
};

function HomeIcon() {
  return (
    <svg width={22} height={20} viewBox="0 0 22 20" fill="none">
      <path d="M1.00002 9.47059L11 1L21 9.47059" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" stroke="#2563EB" />
      <path d="M3.22219 8.41176V19H18.7777V8.41176" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" stroke="#2563EB" />
    </svg>
  );
}

function HomeIconActive() {
  return (
    <svg width={22} height={20} viewBox="0 0 22 20" fill="none">
      <path
        d="M1 9.47059L11 1L21 9.47059V18C21 18.5523 20.5523 19 20 19H2C1.44772 19 1 18.5523 1 18V9.47059Z"
        fill="#2563EB"
      />
    </svg>
  );
}

function ReservationIcon() {
  return (
    <svg width={20} height={22} viewBox="0 0 20 22" fill="none">
      <rect x="1" y="4" width="18" height="17" rx="2.5" stroke="#2563EB" strokeWidth={2} />
      <path d="M1 9H19" strokeWidth={2} stroke="#2563EB" />
      <path d="M5.5 1V5.5" strokeWidth={2} strokeLinecap="round" stroke="#2563EB" />
      <path d="M14.5 1V5.5" strokeWidth={2} strokeLinecap="round" stroke="#2563EB" />
    </svg>
  );
}

function ReservationIconActive() {
  return (
    <svg width={20} height={22} viewBox="0 0 20 22" fill="none">
      <path
        d="M20 12.5714H15.7143C14.5776 12.5714 13.4876 13.0681 12.6838 13.9522C11.8801 14.8363 11.4286 16.0354 11.4286 17.2857V22H2.85714C2.09938 22 1.37266 21.6689 0.836838 21.0795C0.30102 20.4901 0 19.6907 0 18.8571V9.42857H20V12.5714Z"
        fill="#2563EB"
      />
      <path
        d="M12.8571 22V17.2857C12.8571 16.4522 13.1582 15.6528 13.694 15.0634C14.2298 14.474 14.9565 14.1429 15.7143 14.1429H20L12.8571 22ZM15.7143 0C16.0932 0 16.4565 0.165561 16.7244 0.460261C16.9923 0.754961 17.1429 1.15466 17.1429 1.57143V3.14286C17.9006 3.14286 18.6273 3.47398 19.1632 4.06338C19.699 4.65278 20 5.45218 20 6.28571V7.85714H0V6.28571C0 5.45218 0.30102 4.65278 0.836838 4.06338C1.37266 3.47398 2.09938 3.14286 2.85714 3.14286V1.57143C2.85714 1.15466 3.00765 0.754961 3.27556 0.460261C3.54347 0.165561 3.90683 0 4.28571 0C4.6646 0 5.02796 0.165561 5.29587 0.460261C5.56378 0.754961 5.71429 1.15466 5.71429 1.57143V3.14286H14.2857V1.57143C14.2857 1.15466 14.4362 0.754961 14.7041 0.460261C14.972 0.165561 15.3354 0 15.7143 0Z"
        fill="#2563EB"
      />
    </svg>
  );
}

function CardIcon() {
  return (
    <svg width={25} height={20} viewBox="0 0 25 20" fill="none">
      <path
        d="M0 3.33333C0 2.44928 0.32924 1.60143 0.915291 0.976311C1.50134 0.351189 2.2962 0 3.125 0H21.875C22.7038 0 23.4987 0.351189 24.0847 0.976311C24.6708 1.60143 25 2.44928 25 3.33333V16.6667C25 17.5507 24.6708 18.3986 24.0847 19.0237C23.4987 19.6488 22.7038 20 21.875 20H3.125C2.2962 20 1.50134 19.6488 0.915291 19.0237C0.32924 18.3986 0 17.5507 0 16.6667V3.33333ZM3.125 1.66667C2.7106 1.66667 2.31317 1.84226 2.02015 2.15482C1.72712 2.46738 1.5625 2.89131 1.5625 3.33333V5H23.4375V3.33333C23.4375 2.89131 23.2729 2.46738 22.9799 2.15482C22.6868 1.84226 22.2894 1.66667 21.875 1.66667H3.125ZM23.4375 8.33333H1.5625V16.6667C1.5625 17.1087 1.72712 17.5326 2.02015 17.8452C2.31317 18.1577 2.7106 18.3333 3.125 18.3333H21.875C22.2894 18.3333 22.6868 18.1577 22.9799 17.8452C23.2729 17.5326 23.4375 17.1087 23.4375 16.6667V8.33333Z"
        fill="#2563EB"
      />
      <path
        d="M2.60449 11.7647C2.60449 11.3747 2.74168 11.0006 2.98586 10.7248C3.23005 10.449 3.56124 10.2941 3.90658 10.2941H5.20866C5.55399 10.2941 5.88518 10.449 6.12937 10.7248C6.37356 11.0006 6.51074 11.3747 6.51074 11.7647V13.2353C6.51074 13.6253 6.37356 13.9994 6.12937 14.2752C5.88518 14.5509 5.55399 14.7059 5.20866 14.7059H3.90658C3.56124 14.7059 3.23005 14.5509 2.98586 14.2752C2.74168 13.9994 2.60449 13.6253 2.60449 13.2353V11.7647Z"
        fill="#2563EB"
      />
    </svg>
  );
}

function CardIconActive() {
  return (
    <svg width={25} height={20} viewBox="0 0 25 20" fill="none">
      <rect x="0" y="0" width="25" height="20" rx="3.33" fill="#2563EB" />
      <rect x="0" y="7.5" width="25" height="3.5" fill="#DBEAFE" />
    </svg>
  );
}

function ProfileIcon() {
  return (
    <svg width={20} height={20} viewBox="0 0 22 22" fill="none">
      <path
        d="M16 5.70588C16 8.30487 13.7614 10.4118 11 10.4118C8.23858 10.4118 6 8.30487 6 5.70588C6 3.1069 8.23858 1 11 1C13.7614 1 16 3.1069 16 5.70588Z"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#2563EB"
      />
      <path
        d="M1 21C1 16.2941 6 13.9412 11 13.9412C16 13.9412 21 16.2941 21 21"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#2563EB"
      />
    </svg>
  );
}

function ProfileIconActive() {
  return (
    <svg width={20} height={20} viewBox="0 0 22 22" fill="none">
      <circle cx="11" cy="6" r="4.5" fill="#2563EB" />
      <path d="M1 21C1 16.2941 6 13.9412 11 13.9412C16 13.9412 21 16.2941 21 21H1Z" fill="#2563EB" />
    </svg>
  );
}

// "Barre action" height: border-top 1 + paddingTop 22 + pill 54 + paddingBottom 24 = 101px, plus the device's safe area.
export const BOTTOM_NAV_HEIGHT = "calc(101px + env(safe-area-inset-bottom, 0px))";
// Scroll content clearance: nav height plus a visible gap so the last section never touches the bar.
export const BOTTOM_NAV_CLEARANCE = `calc(${BOTTOM_NAV_HEIGHT} + 16px)`;

const TABS: { id: NavTab; label: string }[] = [
  { id: "home", label: "Accueil" },
  { id: "bookings", label: "Réservation" },
  { id: "subscription", label: "Abonnement" },
  { id: "profile", label: "Profil" },
];

const ROUTES: Record<NavTab, "/home" | "/stations" | "/subscription" | "/profile"> = {
  home: "/home",
  bookings: "/stations",
  subscription: "/subscription",
  profile: "/profile",
};

function TabIcon({ id, isActive }: { id: NavTab; isActive: boolean }) {
  if (id === "home") return isActive ? <HomeIconActive /> : <HomeIcon />;
  if (id === "bookings") return isActive ? <ReservationIconActive /> : <ReservationIcon />;
  if (id === "subscription") return isActive ? <CardIconActive /> : <CardIcon />;
  return isActive ? <ProfileIconActive /> : <ProfileIcon />;
}

export function BottomNav({ active, onPlaceholder }: BottomNavProps) {
  const router = useRouter();

  return (
    <div
      className="fixed bottom-0 left-1/2 z-50 flex w-full max-w-[430px] -translate-x-1/2 items-center justify-center border-t border-[#e1e8f5] bg-white"
      style={{ paddingTop: 22, paddingLeft: "clamp(16px, 5vw, 20px)", paddingRight: "clamp(16px, 5vw, 20px)", paddingBottom: safeBottom(24) }}
    >
      <div
        className="flex w-full flex-row items-center justify-center gap-[10px] overflow-hidden rounded-[27px] border border-[#dbeafe] bg-white"
        style={{ paddingLeft: 24, paddingRight: 24, height: 54, width: "min(382px, 100%)" }}
      >
        {TABS.map(({ id, label }) => {
          const isActive = id === active;
          const route = ROUTES[id];
          return (
            <button
              type="button"
              key={id}
              onClick={() => {
                if (isActive) return;
                if (route) router.push(route);
                else onPlaceholder(`Écran "${label}" à venir`);
              }}
              className="flex min-w-0 flex-1 flex-col items-center justify-center gap-1"
              style={{ height: 46 }}
            >
              <div
                className={`flex shrink-0 items-center justify-center rounded-full ${isActive ? "bg-[#dbeafe]" : ""}`}
                style={{ width: 60, height: 30 }}
              >
                <TabIcon id={id} isActive={isActive} />
              </div>
              <span className="whitespace-nowrap text-[10px] font-semibold text-action">{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
