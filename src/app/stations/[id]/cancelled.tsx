import { Pressable, Text, View } from "react-native";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Path } from "react-native-svg";
import { formatFcfa } from "../../../constants/stations";

const appIcon = require("../../../../assets/images/notification-icon.png") as number;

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

export default function CancelledScreen() {
  const insets = useSafeAreaInsets();
  const { total, dateTime, method } = useLocalSearchParams<{
    total?: string;
    dateTime?: string;
    method?: string;
  }>();

  const totalAmount = Number(total ?? 0);
  const [datePart, timePart] = (dateTime ?? "").split(" · ");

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
            <Text className="text-sm font-bold text-secondary">Réservation annulée</Text>
            <Text className="text-[13px] text-text-muted">
              {method
                ? `Votre remboursement de ${formatFcfa(totalAmount)} arrivera sous 24 h sur ${method}.`
                : `Votre remboursement de ${formatFcfa(totalAmount)} arrivera sous 24 h.`}
            </Text>
          </View>
        </View>

        <View className="flex-1 items-center justify-center gap-3">
          <View className="items-center justify-center rounded-full bg-[#94a3b8]" style={{ width: 88, height: 88 }}>
            <CheckIcon />
          </View>
          <Text className="text-center text-2xl font-bold text-secondary">Réservation annulée</Text>
          <Text className="text-center text-sm text-text-muted">
            {datePart && timePart
              ? `Le créneau du ${datePart} à ${timePart} a été libéré.`
              : "Le créneau a été libéré."}
          </Text>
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
