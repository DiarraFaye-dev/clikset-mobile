import type { ReactNode } from "react";
import { safeTop } from "@/lib/safe-area";
import { BOTTOM_NAV_CLEARANCE, BottomNav } from "./BottomNav";

type NavTab = "home" | "bookings" | "subscription" | "profile";

type AppScreenLayoutProps = {
  active: NavTab;
  children: ReactNode;
  onPlaceholder: (label: string) => void;
};

export function AppScreenLayout({ active, children, onPlaceholder }: AppScreenLayoutProps) {
  return (
    <div className="flex min-h-dvh flex-1 flex-col overflow-hidden bg-white">
      <div
        className="min-h-0 flex-1 overflow-y-auto"
        style={{
          paddingTop: safeTop(8),
          paddingLeft: "clamp(16px, 5vw, 20px)",
          paddingRight: "clamp(16px, 5vw, 20px)",
          paddingBottom: BOTTOM_NAV_CLEARANCE,
        }}
      >
        {children}
      </div>

      <BottomNav active={active} onPlaceholder={onPlaceholder} />
    </div>
  );
}
