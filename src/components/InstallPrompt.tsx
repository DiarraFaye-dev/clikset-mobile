import { useCallback, useEffect, useState } from "react";
import { Platform, Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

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
  const insets = useSafeAreaInsets();
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showIOSHint] = useState(
    () => Platform.OS === "web" && typeof window !== "undefined" && !isStandalone() && isIOSSafari(),
  );
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (Platform.OS !== "web" || isStandalone() || showIOSHint) return;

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

  if (Platform.OS !== "web" || dismissed) return null;
  if (!deferredPrompt && !showIOSHint) return null;

  return (
    <View
      style={{ position: "absolute", left: 16, right: 16, top: 12 + insets.top, zIndex: 50 }}
      pointerEvents="box-none"
    >
      <View className="flex-row items-center justify-between rounded-xl bg-primary px-4 py-3">
        <Text className="flex-1 pr-3 text-sm font-medium text-white">
          {showIOSHint
            ? "Installez ClikSet : appuyez sur Partager puis « Sur l'écran d'accueil »"
            : "Installez ClikSet pour un accès plus rapide"}
        </Text>
        {!showIOSHint && (
          <Pressable onPress={handleInstall} className="mr-2 rounded-lg bg-action px-3 py-2">
            <Text className="text-sm font-semibold text-white">Installer</Text>
          </Pressable>
        )}
        <Pressable onPress={() => setDismissed(true)} hitSlop={8}>
          <Text className="text-lg text-white">×</Text>
        </Pressable>
      </View>
    </View>
  );
}
