import { useEffect, useState } from "react";
import { Animated, Dimensions, Modal, Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Camera, Image as ImageIcon } from "lucide-react-native";

type PhotoSourceSheetProps = {
  visible: boolean;
  onClose: () => void;
  onPickCamera: () => void;
  onPickLibrary: () => void;
};

const SCREEN_HEIGHT = Dimensions.get("window").height;

export function PhotoSourceSheet({ visible, onClose, onPickCamera, onPickLibrary }: PhotoSourceSheetProps) {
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
          className="gap-3 bg-white px-5 pt-3"
          style={{ borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingBottom: 24 + insets.bottom }}
        >
          <View className="items-center">
            <View className="h-1 w-10 rounded-full" style={{ backgroundColor: "#ccd6e5" }} />
          </View>

          <Text className="text-xl font-bold text-secondary">Choisir une photo</Text>

          <Pressable
            onPress={onPickCamera}
            className="flex-row items-center gap-3 rounded-2xl border border-border-light bg-white px-4 py-3.5 active:opacity-80"
          >
            <View className="items-center justify-center rounded-full bg-[#dbeafe]" style={{ width: 40, height: 40 }}>
              <Camera size={20} color="#2563eb" />
            </View>
            <View className="flex-1 gap-0.5">
              <Text className="text-sm font-semibold text-secondary">Prendre une photo</Text>
              <Text className="text-xs text-text-muted">Utiliser l’appareil photo</Text>
            </View>
          </Pressable>

          <Pressable
            onPress={onPickLibrary}
            className="flex-row items-center gap-3 rounded-2xl border border-border-light bg-white px-4 py-3.5 active:opacity-80"
          >
            <View className="items-center justify-center rounded-full bg-[#dbeafe]" style={{ width: 40, height: 40 }}>
              <ImageIcon size={20} color="#2563eb" />
            </View>
            <View className="flex-1 gap-0.5">
              <Text className="text-sm font-semibold text-secondary">Choisir dans la galerie</Text>
              <Text className="text-xs text-text-muted">Depuis vos photos enregistrées</Text>
            </View>
          </Pressable>

          <Pressable
            onPress={onClose}
            className="items-center rounded-xl bg-[#fbe3df] py-3 active:opacity-80"
          >
            <Text className="text-sm font-semibold" style={{ color: "#d9442b" }}>Annuler</Text>
          </Pressable>
        </View>
      </Animated.View>
    </Modal>
  );
}
