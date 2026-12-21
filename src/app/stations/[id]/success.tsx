import { useEffect, useRef } from "react";
import { Pressable, Text, View } from "react-native";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Path } from "react-native-svg";
import { addBooking } from "../../../constants/bookings";
import { formatFcfa, getStationById } from "../../../constants/stations";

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

export default function SuccessScreen() {
  const insets = useSafeAreaInsets();
  const { id, total, method, dateTime, services, vehicle, reference, backupCode } = useLocalSearchParams<{
    id: string;
    total?: string;
    method?: string;
    dateTime?: string;
    services?: string;
    vehicle?: string;
    reference?: string;
    backupCode?: string;
  }>();

  const totalAmount = Number(total ?? 0);
  const [datePart, timePart] = (dateTime ?? "").split(" · ");

  const recordedRef = useRef(false);
  useEffect(() => {
    if (recordedRef.current) return;
    recordedRef.current = true;
    const station = getStationById(id);
    addBooking({
      stationId: id,
      stationName: station?.name ?? "—",
      services: services || "—",
      dateTime: dateTime ?? "",
      total: totalAmount,
      vehicle: vehicle ?? "",
      reference: reference ?? "",
      backupCode: backupCode ?? "",
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const goToQr = () =>
    router.push({
      pathname: "/stations/[id]/qr",
      params: {
        id,
        total: total ?? "0",
        method: method ?? "",
        dateTime: dateTime ?? "",
        services: services ?? "",
        vehicle: vehicle ?? "",
        reference: reference ?? "",
        backupCode: backupCode ?? "",
      },
    });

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
            <Text className="text-sm font-bold text-secondary">Paiement reçu · {formatFcfa(totalAmount)}</Text>
            <Text className="text-[13px] text-text-muted">
              {datePart && timePart
                ? `Votre réservation du ${datePart} à ${timePart} est confirmée.`
                : "Votre réservation est confirmée."}
            </Text>
          </View>
        </View>

        <View className="flex-1 items-center justify-center gap-3">
          <View className="items-center justify-center rounded-full bg-[#16a34a]" style={{ width: 88, height: 88 }}>
            <CheckIcon />
          </View>
          <Text className="text-center text-2xl font-bold text-secondary">Paiement réussi</Text>
          <Text className="text-center text-sm text-text-muted">Un reçu vous a été envoyé par SMS.</Text>

          <View className="w-full gap-2.5 rounded-2xl border border-border-light bg-white p-4">
            <View className="flex-row items-center gap-2">
              <Text className="flex-1 text-sm text-text-muted">Moyen de paiement</Text>
              <Text className="text-sm font-semibold text-secondary">{method || "—"}</Text>
            </View>
            <View className="h-px bg-border-light" />
            <View className="flex-row items-center gap-2">
              <Text className="flex-1 text-sm text-text-muted">Référence</Text>
              <Text className="text-sm font-semibold text-secondary">{reference || "—"}</Text>
            </View>
            <View className="h-px bg-border-light" />
            <View className="flex-row items-center gap-2">
              <Text className="flex-1 text-sm text-text-muted">Montant</Text>
              <Text className="text-sm font-bold text-action">{formatFcfa(totalAmount)}</Text>
            </View>
          </View>
        </View>
      </View>

      <View
        className="border-t"
        style={{ borderColor: "#e1e8f5", paddingHorizontal: 20, paddingTop: 16, paddingBottom: 20 + insets.bottom }}
      >
        <Pressable onPress={goToQr} className="items-center rounded-[14px] bg-action py-4">
          <Text className="text-base font-semibold text-white">Voir mon QR de réservation</Text>
        </Pressable>
      </View>
    </View>
  );
}
