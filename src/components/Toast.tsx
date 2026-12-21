import { useEffect, useState } from "react";
import { Animated, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type ToastProps = {
  message: string | null;
};

export function Toast({ message }: ToastProps) {
  const insets = useSafeAreaInsets();
  const [opacity] = useState(() => new Animated.Value(0));

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: message ? 1 : 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [message, opacity]);

  if (!message) return null;

  return (
    <Animated.View
      style={{
        position: "absolute",
        left: 24,
        right: 24,
        bottom: 32 + insets.bottom,
        alignItems: "center",
        opacity,
      }}
      pointerEvents="none"
    >
      <Animated.View className="rounded-xl bg-primary px-5 py-3">
        <Text className="text-sm font-medium text-white">{message}</Text>
      </Animated.View>
    </Animated.View>
  );
}
