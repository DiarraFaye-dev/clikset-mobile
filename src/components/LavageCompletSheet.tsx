import { useEffect, useState } from "react";
import { Animated, Dimensions, Modal, Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { COMPLETE_INCLUDES, COMPLETE_SAVINGS, formatFcfa } from "../constants/stations";

type LavageCompletSheetProps = {
  visible: boolean;
  price: number;
  onClose: () => void;
  onChoose: () => void;
};

const SCREEN_HEIGHT = Dimensions.get("window").height;

export function LavageCompletSheet({ visible, price, onClose, onChoose }: LavageCompletSheetProps) {
  const insets = useSafeAreaInsets();
  const [translateY] = useState(() => new Animated.Value(SCREEN_HEIGHT));
  const [backdropOpacity] = useState(() => new Animated.Value(0));
  const [renderSheet, setRenderSheet] = useState(visible);
  const [prevVisible, setPrevVisible] = useState(visible);

  if (visible !== prevVisible) {
    setPrevVisible(visible);
    if (visible) setRenderSheet(true);
  }

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(translateY, { toValue: 0, duration: 300, useNativeDriver: true }),
        Animated.timing(backdropOpacity, { toValue: 1, duration: 300, useNativeDriver: true }),
      ]).start();
    } else if (renderSheet) {
      Animated.parallel([
        Animated.timing(translateY, { toValue: SCREEN_HEIGHT, duration: 250, useNativeDriver: true }),
        Animated.timing(backdropOpacity, { toValue: 0, duration: 250, useNativeDriver: true }),
      ]).start(({ finished }) => {
        if (finished) setRenderSheet(false);
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  if (!renderSheet) return null;

  return (
    <Modal visible transparent animationType="none" onRequestClose={onClose}>
      <Animated.View
        pointerEvents={visible ? "auto" : "none"}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "#0f1f3d",
          opacity: backdropOpacity.interpolate({ inputRange: [0, 1], outputRange: [0, 0.55] }),
        }}
      >
        <Pressable onPress={onClose} style={{ flex: 1 }} />
      </Animated.View>

      <Animated.View
        pointerEvents={visible ? "auto" : "none"}
        style={{ position: "absolute", left: 0, right: 0, bottom: 0, transform: [{ translateY }] }}
      >
        <View
          className="gap-3.5 bg-white px-5 pt-3"
          style={{
            borderTopLeftRadius: 24,
            borderTopRightRadius: 24,
            paddingBottom: 24 + insets.bottom,
          }}
        >
          <View className="items-center">
            <View className="h-1 w-10 rounded-full" style={{ backgroundColor: "#ccd6e5" }} />
          </View>

          <View className="flex-row items-center justify-between">
            <Text className="text-xl font-bold text-secondary">Lavage complet</Text>
            <Text className="text-xl font-bold text-action">{formatFcfa(price)}</Text>
          </View>
          <Text className="-mt-2 text-[13px] text-text-muted">Tout est inclus · durée environ 45 minutes</Text>

          <View className="self-start rounded-full px-2.5 py-1.5" style={{ backgroundColor: "#dbfce8" }}>
            <Text className="text-xs font-semibold" style={{ color: "#176633" }}>
              Vous économisez {formatFcfa(COMPLETE_SAVINGS)} par rapport aux services séparés
            </Text>
          </View>

          <View>
            {COMPLETE_INCLUDES.map((item, index) => (
              <View
                key={item.name}
                className="flex-row items-center gap-3 py-2.5"
                style={index < COMPLETE_INCLUDES.length - 1 ? { borderBottomWidth: 1, borderBottomColor: "#e1e8f5" } : undefined}
              >
                <View
                  className="shrink-0 items-center justify-center rounded-full"
                  style={{ width: 22, height: 22, backgroundColor: "#dbfce8" }}
                >
                  <Text className="text-xs font-bold" style={{ color: "#17a34a" }}>✓</Text>
                </View>
                <View className="flex-1 gap-0.5">
                  <Text className="text-sm font-semibold text-secondary">{item.name}</Text>
                  <Text className="text-xs text-text-muted">{item.detail}</Text>
                </View>
                <Text
                  className="text-[13px] font-medium"
                  style={{ color: item.price === 0 ? "#17a34a" : "#5c6b82" }}
                >
                  {item.price === 0 ? "Offert" : formatFcfa(item.price)}
                </Text>
              </View>
            ))}
          </View>

          <Pressable onPress={onChoose} className="items-center rounded-[14px] bg-action py-4 active:opacity-90">
            <Text className="text-base font-semibold text-white">Choisir le lavage complet</Text>
          </Pressable>

          <Pressable onPress={onClose} className="items-center py-1 active:opacity-70">
            <Text className="text-sm font-semibold text-text-muted">Fermer</Text>
          </Pressable>
        </View>
      </Animated.View>
    </Modal>
  );
}
