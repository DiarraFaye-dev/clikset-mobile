import { Pressable, Text, View } from "react-native";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Path } from "react-native-svg";
import { formatFcfa } from "../../constants/stations";

const appIcon = require("../../../assets/images/notification-icon.png") as number;

const MONTHS_FR = [
  "janv.",
  "févr.",
  "mars",
  "avr.",
  "mai",
  "juin",
  "juil.",
  "août",
  "sept.",
  "oct.",
  "nov.",
  "déc.",
];

function nextRenewalLabel() {
  const date = new Date();
  date.setMonth(date.getMonth() + 1);
  return `${date.getDate()} ${MONTHS_FR[date.getMonth()]} ${date.getFullYear()}`;
}

function CheckIcon() {
  return (
    <Svg width={44} height={44} viewBox="0 0 44 44" fill="none">
      <Path
        d="M9.16667 22L18.3333 31.1667L34.8333 12.8333"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="white"
      />
    </Svg>
  );
}

export default function SubscriptionActivatedScreen() {
  const insets = useSafeAreaInsets();
  const { planName, washes, price, method } = useLocalSearchParams<{
    planName?: string;
    washes?: string;
    price?: string;
    method?: string;
  }>();

  const priceAmount = Number(price ?? 0);
  const renewalLabel = nextRenewalLabel();

  return (
    <View className="flex-1 bg-bg-light">
      <View className="flex-1" style={{ paddingHorizontal: 20, paddingTop: 16 + insets.top, gap: 16 }}>
        <View
          className="flex-row gap-3 rounded-[18px] border border-border-light bg-white px-3.5 py-3"
          style={{ shadowColor: "#000", shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.12, shadowRadius: 16, elevation: 4 }}
        >
          <Image source={appIcon} style={{ width: 40, height: 40, borderRadius: 10 }} contentFit="cover" />
          <View className="min-w-0 flex-1 gap-0.5">
            <View className="flex-row items-center gap-1.5">
              <Text className="flex-1 text-[11px] font-semibold text-text-muted">CLIKSET</Text>
              <Text className="text-[11px] text-placeholder">maintenant</Text>
            </View>
            <Text className="text-sm font-bold text-secondary">Abonnement activé · {formatFcfa(priceAmount)}</Text>
            <Text className="text-[13px] text-text-muted">
              {planName} · {washes} lavages par mois. Prochain renouvellement le {renewalLabel}.
            </Text>
          </View>
        </View>

        <View className="flex-1 items-center justify-center gap-3">
          <View className="items-center justify-center rounded-full bg-[#16a34a]" style={{ width: 88, height: 88 }}>
            <CheckIcon />
          </View>
          <Text className="text-center text-2xl font-bold text-secondary">Abonnement activé</Text>
          <Text className="text-center text-sm text-text-muted">Vos {washes} lavages du mois sont disponibles.</Text>

          <View className="w-full gap-2.5 rounded-2xl border border-border-light bg-white p-4">
            <View className="flex-row items-center gap-2">
              <Text className="flex-1 text-sm text-text-muted">Formule</Text>
              <Text className="text-sm font-semibold text-secondary">{planName}</Text>
            </View>
            <View className="h-px bg-border-light" />
            <View className="flex-row items-center gap-2">
              <Text className="flex-1 text-sm text-text-muted">Prochain renouvellement</Text>
              <Text className="text-sm font-semibold text-secondary">{renewalLabel}</Text>
            </View>
            <View className="h-px bg-border-light" />
            <View className="flex-row items-center gap-2">
              <Text className="flex-1 text-sm text-text-muted">Montant payé ({method})</Text>
              <Text className="text-sm font-bold text-action">{formatFcfa(priceAmount)}</Text>
            </View>
          </View>
        </View>
      </View>

      <View
        className="border-t"
        style={{ borderColor: "#e1e8f5", paddingHorizontal: 20, paddingTop: 16, paddingBottom: 20 + insets.bottom }}
      >
        <Pressable onPress={() => router.replace("/home")} className="items-center rounded-[14px] bg-action py-4">
          <Text className="text-base font-semibold text-white">Retour à l&apos;accueil</Text>
        </Pressable>
      </View>
    </View>
  );
}
