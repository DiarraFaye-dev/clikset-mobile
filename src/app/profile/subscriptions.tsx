import { Pressable, Text, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft, Car } from "lucide-react-native";

type SubscriptionStatus = "active" | "ended";

type SubscriptionHistoryItem = {
  id: string;
  planName: string;
  period: string;
  status: SubscriptionStatus;
};

const HISTORY: SubscriptionHistoryItem[] = [
  { id: "1", planName: "Pass Auto", period: "Depuis le 15 nov. 2026", status: "active" },
  { id: "2", planName: "Découverte", period: "15 oct. – 14 nov. 2026", status: "ended" },
  { id: "3", planName: "Découverte", period: "15 sept. – 14 oct. 2026", status: "ended" },
];

export default function SubscriptionHistoryScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1 bg-bg-light">
      <View
        className="flex-row items-center gap-3"
        style={{ paddingTop: 8 + insets.top, paddingHorizontal: 20, paddingBottom: 8 }}
      >
        <Pressable
          onPress={() => router.back()}
          className="h-10 w-10 items-center justify-center rounded-full border border-border-light bg-white active:opacity-80"
        >
          <ChevronLeft size={22} color="#0f1f3d" />
        </Pressable>
        <Text className="flex-1 text-[20px] font-bold text-secondary">Mes abonnements</Text>
      </View>

      <View style={{ paddingHorizontal: 20, paddingTop: 10, gap: 10 }}>
        {HISTORY.map((item) => (
          <View
            key={item.id}
            className="flex-row items-center gap-3 rounded-2xl border border-border-light bg-white p-3.5"
          >
            <View className="h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#dbeafe]">
              <Car size={22} color="#2563eb" />
            </View>
            <View className="min-w-0 flex-1 gap-0.5">
              <Text className="text-sm font-semibold text-secondary">{item.planName}</Text>
              <Text className="text-xs text-text-muted">{item.period}</Text>
            </View>
            <View
              className="shrink-0 rounded-full px-2.5 py-1"
              style={{ backgroundColor: item.status === "active" ? "#dbeafe" : "#edf2fa" }}
            >
              <Text
                className="text-[11px] font-semibold"
                style={{ color: item.status === "active" ? "#2563eb" : "#6b7894" }}
              >
                {item.status === "active" ? "Actif" : "Terminé"}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}
