import type { ReactNode } from "react";
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft } from "lucide-react-native";

type AuthScreenLayoutProps = {
  onBack: () => void;
  children: ReactNode;
  footer: ReactNode;
  topBarExtra?: ReactNode;
};

export function AuthScreenLayout({ onBack, children, footer, topBarExtra }: AuthScreenLayoutProps) {
  const insets = useSafeAreaInsets();

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-bg-light"
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={insets.top}
    >
      {topBarExtra}

      <View className="shrink-0 flex-row items-center gap-3 px-5" style={{ paddingTop: 8 + insets.top }}>
        <Pressable
          onPress={onBack}
          accessibilityLabel="Retour"
          className="h-10 w-10 items-center justify-center rounded-full border border-border-light bg-white"
        >
          <ChevronLeft size={22} color="#0f1f3d" />
        </Pressable>
      </View>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 20, paddingTop: 14 }}
        keyboardShouldPersistTaps="handled"
      >
        {children}
      </ScrollView>

      <View
        className="shrink-0 border-t border-border-light bg-white px-5 pt-4"
        style={{ paddingBottom: 16 + insets.bottom }}
      >
        {footer}
      </View>
    </KeyboardAvoidingView>
  );
}
