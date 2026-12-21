import { Pressable, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Path } from "react-native-svg";
import { formatFcfa, getStationById } from "../../../constants/stations";

const QR_MODULES: [number, number][] = [
  [93, 9],
  [93, 37],
  [93, 51],
  [93, 65],
  [93, 79],
  [9, 93],
  [23, 93],
  [51, 93],
  [93, 93],
  [163, 93],
  [177, 93],
  [93, 107],
  [107, 107],
  [135, 107],
  [177, 107],
  [107, 121],
  [149, 121],
  [163, 121],
  [177, 121],
  [93, 135],
  [107, 135],
  [121, 135],
  [177, 135],
  [121, 149],
  [149, 149],
  [163, 149],
  [107, 163],
  [149, 163],
  [163, 163],
  [93, 177],
  [107, 177],
  [135, 177],
  [177, 177],
];

const QR_MARKERS: [number, number][] = [
  [9, 9],
  [121, 9],
  [9, 121],
];

function CheckIcon({ size = 24 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M5 12L9.83333 17L19 7"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="white"
      />
    </Svg>
  );
}

function QrGlyph({ size = 150 }: { size?: number }) {
  const scale = size / 200;
  return (
    <View style={{ width: size, height: size }}>
      {QR_MARKERS.map(([left, top]) => (
        <View
          key={`marker-${left}-${top}`}
          style={{ position: "absolute", left: left * scale, top: top * scale, width: 70 * scale, height: 70 * scale, backgroundColor: "#0f1f3d" }}
        >
          <View style={{ position: "absolute", left: 14 * scale, top: 14 * scale, width: 42 * scale, height: 42 * scale, backgroundColor: "white" }}>
            <View style={{ position: "absolute", left: 14 * scale, top: 14 * scale, width: 14 * scale, height: 14 * scale, backgroundColor: "#0f1f3d" }} />
          </View>
        </View>
      ))}
      {QR_MODULES.map(([left, top]) => (
        <View
          key={`module-${left}-${top}`}
          style={{ position: "absolute", left: left * scale, top: top * scale, width: 14 * scale, height: 14 * scale, backgroundColor: "#0f1f3d" }}
        />
      ))}
    </View>
  );
}

export default function QrScreen() {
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
  const station = getStationById(id);

  if (!station) {
    return (
      <View className="flex-1 items-center justify-center bg-bg-light">
        <Text className="text-secondary">Station introuvable</Text>
      </View>
    );
  }

  const totalAmount = Number(total ?? 0);
  const [datePart, timePart] = (dateTime ?? "").split(" · ");
  const digits = (backupCode ?? "").padStart(4, "0").split("").slice(0, 4);

  const goToCancel = () =>
    router.push({
      pathname: "/stations/[id]/cancel",
      params: {
        id: station.id,
        services: services ?? "",
        dateTime: dateTime ?? "",
        total: total ?? "0",
        method: method ?? "",
      },
    });

  return (
    <View className="flex-1 bg-bg-light">
        <View className="flex-1" style={{ paddingHorizontal: 20, paddingTop: 16 + insets.top, gap: 10 }}>
          <View className="flex-row items-center gap-3">
            <View className="items-center justify-center rounded-full bg-[#16a34a]" style={{ width: 44, height: 44 }}>
              <CheckIcon />
            </View>
            <View className="min-w-0 flex-1 gap-0.5">
              <Text className="text-[20px] font-bold text-secondary">Réservation confirmée</Text>
              <Text className="text-[13px] text-text-muted">Montrez ce QR à l&apos;agent à votre arrivée</Text>
            </View>
          </View>

          <View className="gap-2.5 rounded-[20px] border border-[#e1e8f5] bg-[#dbeafe] p-3.5">
            <View className="flex-row items-start justify-between">
              <View className="gap-0.5">
                <Text className="text-[10px] font-semibold text-text-muted">JOUR</Text>
                <Text className="text-xl font-bold text-secondary">{datePart || "—"}</Text>
              </View>
              <View className="items-end gap-0.5">
                <Text className="text-[10px] font-semibold text-text-muted">HEURE</Text>
                <Text className="text-xl font-bold text-secondary">{timePart || "—"}</Text>
              </View>
            </View>

            <View className="flex-row items-start justify-between">
              <View className="gap-0.5">
                <Text className="text-[10px] font-semibold text-text-muted">SERVICE</Text>
                <Text className="text-sm font-semibold text-secondary">{services || "—"}</Text>
              </View>
              <View className="items-end gap-0.5">
                <Text className="text-[10px] font-semibold text-text-muted">STATION</Text>
                <Text className="text-sm font-semibold text-secondary">{station.name}</Text>
              </View>
            </View>

            <View className="flex-row items-start justify-between">
              <View className="gap-0.5">
                <Text className="text-[10px] font-semibold text-text-muted">VÉHICULE</Text>
                <Text className="text-sm font-semibold text-secondary">{vehicle || "—"}</Text>
              </View>
              <View className="items-end gap-0.5">
                <Text className="text-[10px] font-semibold text-text-muted">PRIX</Text>
                <Text className="text-sm font-semibold text-secondary">{formatFcfa(totalAmount)}</Text>
              </View>
            </View>

            <View
              className="w-full"
              style={{ height: 1, borderStyle: "dashed", borderTopWidth: 1.5, borderColor: "#93b4f2" }}
            />

            <View className="items-center gap-2 rounded-[20px] border border-border-light bg-white px-5 py-3.5">
              <View className="rounded-full bg-[#dcfce7] px-2.5 py-1">
                <Text className="text-[11px] font-semibold text-[#16a34a]">
                  ✓ Enregistré sur votre téléphone · disponible hors ligne
                </Text>
              </View>

              <QrGlyph size={165} />

              <Text className="text-center text-base font-bold text-action">{reference || "—"}</Text>
              <Text className="text-sm font-semibold text-secondary">Code de secours</Text>
              <View className="flex-row gap-2.5">
                {digits.map((digit, index) => (
                  <View
                    key={index}
                    className="items-center justify-center rounded-xl border border-border-light bg-bg-light"
                    style={{ width: 44, height: 38 }}
                  >
                    <Text className="text-xl font-bold text-secondary">{digit}</Text>
                  </View>
                ))}
              </View>
              <Text className="text-center text-xs text-text-muted">À utiliser si le scan du QR code échoue.</Text>
            </View>
          </View>
        </View>

        <View
          className="gap-3 border-t"
          style={{ borderColor: "#e1e8f5", paddingHorizontal: 20, paddingTop: 16, paddingBottom: 20 + insets.bottom }}
        >
          <Pressable onPress={() => router.replace("/home")} className="items-center rounded-[14px] bg-action py-4">
            <Text className="text-base font-semibold text-white">Retour à l&apos;accueil</Text>
          </Pressable>
          <Pressable onPress={goToCancel} className="items-center active:opacity-70">
            <Text className="text-sm font-semibold text-red-600">Annuler la réservation</Text>
          </Pressable>
        </View>
    </View>
  );
}
