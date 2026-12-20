import { useEffect, useState } from "react";
import { Animated, Easing, AccessibilityInfo, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Logo } from "../components/Logo";
import { Button } from "../components/Button";

const bgCarwash = require("../../assets/images/bg-carwash.jpg") as number;

// Timeline from the Figma prototype (A0 → A0b smart-animate, A0b → A1 dissolve).
const A0_TO_A0B_DELAY_MS = 400;
const A0_TO_A0B_DURATION_MS = 1100;
const A0B_HOLD_MS = 1600;
const DISSOLVE_MS = 400;

// Figma frame reference: 402×874, logo centered at ~46.9% from the top.
const DESIGN_WIDTH = 402;
const LOGO_WIDTH = 261;
const LOGO_HEIGHT = 229.68;
const LOGO_START_SCALE = 160 / LOGO_WIDTH;
const TRACK_WIDTH = 120;
const TRACK_HEIGHT = 4;
const TRACK_BOTTOM_FRACTION = 0.126;

const styles = StyleSheet.create({
  progressBar: {
    height: TRACK_HEIGHT,
    borderRadius: 2,
    backgroundColor: "#60a5fa",
  },
});

export default function SplashScreen() {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const scale = width / DESIGN_WIDTH;

  const [logoScale] = useState(() => new Animated.Value(LOGO_START_SCALE));
  const [logoOpacity] = useState(() => new Animated.Value(0));
  const [progressFraction] = useState(() => new Animated.Value(8 / TRACK_WIDTH));
  const [introOpacity] = useState(() => new Animated.Value(1));
  const [welcomeOpacity] = useState(() => new Animated.Value(0));

  useEffect(() => {
    let cancelled = false;
    AccessibilityInfo.isReduceMotionEnabled().then((reduced) => {
      if (cancelled) return;
      if (reduced) {
        logoScale.setValue(1);
        logoOpacity.setValue(1);
        progressFraction.setValue(1);
        introOpacity.setValue(0);
        welcomeOpacity.setValue(1);
        return;
      }

      const easing = Easing.out(Easing.ease);
      Animated.sequence([
        Animated.delay(A0_TO_A0B_DELAY_MS),
        Animated.parallel([
          Animated.timing(logoScale, { toValue: 1, duration: A0_TO_A0B_DURATION_MS, easing, useNativeDriver: true }),
          Animated.timing(logoOpacity, { toValue: 1, duration: A0_TO_A0B_DURATION_MS, easing, useNativeDriver: true }),
          Animated.timing(progressFraction, {
            toValue: 1,
            duration: A0_TO_A0B_DURATION_MS,
            easing,
            useNativeDriver: false,
          }),
        ]),
        Animated.delay(A0B_HOLD_MS),
        Animated.parallel([
          Animated.timing(introOpacity, { toValue: 0, duration: DISSOLVE_MS, useNativeDriver: true }),
          Animated.timing(welcomeOpacity, { toValue: 1, duration: DISSOLVE_MS, useNativeDriver: true }),
        ]),
      ]).start();
    });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const progressWidth = progressFraction.interpolate({
    inputRange: [0, 1],
    outputRange: [8 * scale, TRACK_WIDTH * scale],
  });

  return (
    <View className="flex-1 bg-secondary">
      <Image source={bgCarwash} style={StyleSheet.absoluteFill} contentFit="cover" />
      <LinearGradient
        colors={["rgba(15,31,61,0.72)", "rgba(15,31,61,0.78)", "rgba(15,31,61,0.9)"]}
        locations={[0, 0.5, 1]}
        style={StyleSheet.absoluteFill}
      />

      {/* A0 / A0b — intro layer: logo grows in, progress bar fills. */}
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: introOpacity }]} pointerEvents="none">
        <View
          style={{
            position: "absolute",
            top: "46.9%",
            left: "50%",
            width: LOGO_WIDTH * scale,
            height: LOGO_HEIGHT * scale,
            marginLeft: -(LOGO_WIDTH * scale) / 2,
            marginTop: -(LOGO_HEIGHT * scale) / 2,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Animated.View style={{ opacity: logoOpacity, transform: [{ scale: logoScale }] }}>
            <Logo width={LOGO_WIDTH * scale} height={LOGO_HEIGHT * scale} />
          </Animated.View>
        </View>

        <View
          style={{
            position: "absolute",
            left: "50%",
            marginLeft: -(TRACK_WIDTH * scale) / 2,
            bottom: height * TRACK_BOTTOM_FRACTION + insets.bottom,
            width: TRACK_WIDTH * scale,
            height: TRACK_HEIGHT,
            borderRadius: 2,
            backgroundColor: "#3a4a78",
            overflow: "hidden",
          }}
        >
          <Animated.View style={[styles.progressBar, { width: progressWidth }]} />
        </View>
      </Animated.View>

      {/* A1 — "Bienvenue": logo + tagline + auth actions. */}
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: welcomeOpacity }]}>
        <View className="flex-1 items-center px-5 pt-[250px]" style={{ paddingBottom: 40 + insets.bottom }}>
          <Logo width={LOGO_WIDTH} height={LOGO_HEIGHT} />
          <Text className="mt-3 max-w-full text-center text-base text-[#dbebff]">
            Réservez votre lavage en quelques secondes.
          </Text>

          <View className="mt-auto w-full gap-3">
            <Button variant="primary" onPress={() => router.push("/login")}>
              Se connecter
            </Button>
            <Button variant="outline" onPress={() => router.push("/signup")}>
              Créer un compte
            </Button>
          </View>
        </View>
      </Animated.View>
    </View>
  );
}
