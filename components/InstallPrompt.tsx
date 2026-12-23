"use client";

import { useCallback, useEffect, useState } from "react";
import { safeTop } from "@/lib/safe-area";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

function isStandalone() {
  return (
    window.matchMedia?.("(display-mode: standalone)").matches ||
    (window.navigator as { standalone?: boolean }).standalone === true
  );
}

function isIOSSafari() {
  const ua = window.navigator.userAgent;
  const isIOS = /iphone|ipad|ipod/i.test(ua);
  const isSafari = /safari/i.test(ua) && !/crios|fxios|edgios/i.test(ua);
  return isIOS && isSafari;
}

export function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showIOSHint, setShowIOSHint] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    setShowIOSHint(!isStandalone() && isIOSSafari());
  }, []);

  useEffect(() => {
    if (isStandalone() || showIOSHint) return;

    const onBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
    };
    const onAppInstalled = () => setDeferredPrompt(null);

    window.addEventListener("beforeinstallprompt", onBeforeInstallPrompt);
    window.addEventListener("appinstalled", onAppInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstallPrompt);
      window.removeEventListener("appinstalled", onAppInstalled);
    };
  }, [showIOSHint]);

  const handleInstall = useCallback(async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    setDeferredPrompt(null);
  }, [deferredPrompt]);

  if (dismissed) return null;
  if (!deferredPrompt && !showIOSHint) return null;

  return (
    <div
      style={{ position: "fixed", left: "50%", top: safeTop(12), width: "calc(100% - 32px)", maxWidth: 370, transform: "translateX(-50%)", zIndex: 50 }}
      className="pointer-events-none"
    >
      <div className="pointer-events-auto flex flex-row items-center justify-between rounded-xl bg-primary px-4 py-3">
        <span className="flex-1 pr-3 text-sm font-medium text-white">
          {showIOSHint
            ? "Installez ClikSet : appuyez sur Partager puis « Sur l'écran d'accueil »"
            : "Installez ClikSet pour un accès plus rapide"}
        </span>
        {!showIOSHint && (
          <button
            type="button"
            onClick={handleInstall}
            className="mr-2 rounded-lg bg-action px-3 py-2"
          >
            <span className="text-sm font-semibold text-white">Installer</span>
          </button>
        )}
        <button type="button" onClick={() => setDismissed(true)} className="px-2 text-lg text-white">
          ×
        </button>
      </div>
    </div>
  );
}
