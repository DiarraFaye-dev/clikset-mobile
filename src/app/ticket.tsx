import { Pressable, ScrollView, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Path } from "react-native-svg";
import { ChevronLeft } from "lucide-react-native";
import { archiveTicket } from "../constants/archivedTickets";
import { formatFcfa } from "../constants/stations";
import { useToast } from "../hooks/useToast";
import { Toast } from "../components/Toast";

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
      <Path d="M5 12L9.83333 17L19 7" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" stroke="white" />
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

export default function TicketScreen() {
  const insets = useSafeAreaInsets();
  const { showToast, message } = useToast();
  const { stationName, services, dateTime, total, vehicle, reference, backupCode } = useLocalSearchParams<{
    stationName?: string;
    services?: string;
    dateTime?: string;
    total?: string;
    vehicle?: string;
    reference?: string;
    backupCode?: string;
  }>();

  const totalAmount = Number(total ?? 0);
  const [datePart, timePart] = (dateTime ?? "").split(" · ");
  const digits = (backupCode ?? "").padStart(4, "0").split("").slice(0, 4);

  const handleArchive = () => {
    archiveTicket({
      stationName: stationName ?? "—",
      services: services ?? "—",
      dateTime: dateTime ?? "",
      total: totalAmount,
      vehicle: vehicle ?? "",
      reference: reference ?? "",
      backupCode: backupCode ?? "",
    });
    showToast("Ticket archivé");
  };

  return (
    <>
      <View className="flex-1 bg-bg-light">
        <ScrollView
          contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 8 + insets.top, paddingBottom: 12, gap: 10 }}
          showsVerticalScrollIndicator={false}
        >
          <Pressable
            onPress={() => router.push("/home")}
            className="h-10 w-10 items-center justify-center self-start rounded-full border border-border-light bg-white active:opacity-80"
          >
            <ChevronLeft size={22} color="#0f1f3d" />
          </Pressable>

          <View className="flex-row items-center gap-3">
            <View className="min-w-0 flex-1 gap-0.5">
              <Text className="text-[20px] font-bold text-secondary">Lavage terminé</Text>
              <Text className="text-[13px] text-text-muted">Ticket de votre lavage du {datePart || "—"}</Text>
            </View>
            <View className="items-center justify-center rounded-full bg-[#16a34a]" style={{ width: 44, height: 44 }}>
              <CheckIcon />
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
                <Text className="text-sm font-semibold text-secondary">{stationName || "—"}</Text>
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
        </ScrollView>

        <View
          className="gap-3 border-t"
          style={{ borderColor: "#e1e8f5", paddingHorizontal: 20, paddingTop: 16, paddingBottom: 20 + insets.bottom }}
        >
          <Pressable onPress={() => router.push("/reservations")} className="items-center rounded-[14px] bg-action py-4 active:opacity-80">
            <Text className="text-base font-semibold text-white">Voir mes réservations</Text>
          </Pressable>
          <Pressable onPress={handleArchive} className="items-center active:opacity-70">
            <Text className="text-sm font-semibold text-text-muted">Archiver ce ticket</Text>
          </Pressable>
        </View>
      </View>

      <Toast message={message} />
    </>
  );
}
