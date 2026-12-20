import type { ReactNode } from "react";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BottomNav } from "./BottomNav";

type NavTab = "home" | "bookings" | "subscription" | "profile";

type AppScreenLayoutProps = {
  active: NavTab;
  children: ReactNode;
  onPlaceholder: (label: string) => void;
};

export function AppScreenLayout({ active, children, onPlaceholder }: AppScreenLayoutProps) {
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1 bg-white">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingTop: 8 + insets.top, paddingHorizontal: 20, paddingBottom: 16 }}
      >
        {children}
      </ScrollView>

      <View className="shrink-0 items-center px-5" style={{ paddingTop: 16, paddingBottom: 24 + insets.bottom }}>
        <BottomNav active={active} onPlaceholder={onPlaceholder} />
      </View>
    </View>
  );
}
