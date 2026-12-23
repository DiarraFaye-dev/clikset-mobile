import type { ReactNode } from "react";
import { ChevronLeft } from "lucide-react";
import { safeBottom, safeTop } from "@/lib/safe-area";

type AuthScreenLayoutProps = {
  onBack: () => void;
  children: ReactNode;
  footer: ReactNode;
  topBarExtra?: ReactNode;
};

export function AuthScreenLayout({ onBack, children, footer, topBarExtra }: AuthScreenLayoutProps) {
  return (
    <div className="flex min-h-dvh flex-1 flex-col bg-bg-light">
      {topBarExtra}

      <div
        className="relative shrink-0 flex flex-row items-center gap-3"
        style={{ paddingTop: safeTop(8), paddingLeft: "clamp(16px, 5vw, 20px)", paddingRight: "clamp(16px, 5vw, 20px)" }}
      >
        <button
          type="button"
          onClick={onBack}
          aria-label="Retour"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border-light bg-white"
        >
          <ChevronLeft size={22} color="#0f1f3d" />
        </button>
      </div>

      <div
        className="min-h-0 flex-1 overflow-y-auto"
        style={{ paddingLeft: "clamp(16px, 5vw, 20px)", paddingRight: "clamp(16px, 5vw, 20px)", paddingBottom: 20, paddingTop: 14 }}
      >
        {children}
      </div>

      <div
        className="shrink-0 border-t border-border-light bg-white"
        style={{ paddingLeft: "clamp(16px, 5vw, 20px)", paddingRight: "clamp(16px, 5vw, 20px)", paddingTop: 22, paddingBottom: safeBottom(24) }}
      >
        {footer}
      </div>
    </div>
  );
}
