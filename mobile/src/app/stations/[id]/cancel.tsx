import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Check, ChevronLeft } from "lucide-react-native";
import { formatFcfa, getStationById } from "../../../constants/stations";

const REASONS = ["Changement de programme", "Attente trop longue", "Autre"];

export default function CancelScreen() {
  const insets = useSafeAreaInsets();
  const { id, services, dateTime, total, method } = useLocalSearchParams<{
    id: string;
    services?: string;
    dateTime?: string;
    total?: string;
    method?: string;
  }>();
  const station = getStationById(id);

  const [reason, setReason] = useState(REASONS[0]);

  if (!station) {
    return (
      <View className="flex-1 items-center justify-center bg-bg-light">
        <Text className="text-secondary">Station introuvable</Text>
      </View>
    );
  }

  const totalAmount = Number(total ?? 0);

  const handleCancel = () => {
    router.replace({
      pathname: "/stations/[id]/cancelled",
      params: {
        id: station.id,
        dateTime: dateTime ?? "",
        total: String(totalAmount),
        method: method ?? "",
      },
    });
  };

  return (
    <View className="flex-1 bg-bg-light">
      <View className="flex-row items-center gap-3" style={{ paddingTop: 8 + insets.top, paddingHorizontal: 20, paddingBottom: 8 }}>
        <Pressable
          onPress={() => router.back()}
          className="h-10 w-10 items-center justify-center rounded-full border border-border-light bg-white active:opacity-80"
        >
          <ChevronLeft size={22} color="#0f1f3d" />
        </Pressable>
        <Text className="flex-1 text-[20px] font-bold text-secondary">Annuler la réservation</Text>
      </View>

      <View className="flex-1" style={{ paddingHorizontal: 20, paddingTop: 8, gap: 14 }}>
        <View className="gap-2.5 rounded-2xl border border-border-light bg-white p-4">
          <View className="flex-row items-center gap-2">
            <Text className="flex-1 text-sm text-text-muted">Station</Text>
            <Text className="text-sm font-semibold text-secondary">{station.name}</Text>
          </View>
          <View className="h-px bg-border-light" />
          <View className="flex-row items-center gap-2">
            <Text className="flex-1 text-sm text-text-muted">Date et heure</Text>
            <Text className="text-sm font-semibold text-secondary">{dateTime || "—"}</Text>
          </View>
          <View className="h-px bg-border-light" />
          <View className="flex-row items-center gap-2">
            <Text className="flex-1 text-sm text-text-muted">Service</Text>
            <Text className="text-sm font-semibold text-secondary">{services || "—"}</Text>
          </View>
          <View className="h-px bg-border-light" />
          <View className="flex-row items-center gap-2">
            <Text className="flex-1 text-sm text-text-muted">Montant</Text>
            <Text className="text-sm font-bold text-action">{formatFcfa(totalAmount)}</Text>
          </View>
        </View>

        <View className="rounded-xl bg-[#fef3c7] px-3.5 py-3">
          <Text className="text-[13px] text-[#92400e]">
            Annulation gratuite jusqu&apos;à 1 h avant le créneau. Le remboursement est envoyé sur votre moyen de
            paiement sous 24 h.
          </Text>
        </View>

        <Text className="text-[15px] font-semibold text-secondary">Motif (facultatif)</Text>

        <View className="gap-2">
          {REASONS.map((item) => {
            const isSelected = item === reason;
            return (
              <Pressable
                key={item}
                onPress={() => setReason(item)}
                className="flex-row items-center gap-2.5 rounded-xl border px-3.5 py-3"
                style={{
                  borderWidth: isSelected ? 1.5 : 1,
                  borderColor: isSelected ? "#2563eb" : "#e1e8f5",
                  backgroundColor: isSelected ? "#dbeafe" : "white",
                }}
              >
                <Text className="flex-1 text-sm font-medium text-secondary">{item}</Text>
                {isSelected ? <Check size={18} color="#2563eb" /> : null}
              </Pressable>
            );
          })}
        </View>
      </View>

      <View
        className="gap-2.5 border-t"
        style={{ borderColor: "#e1e8f5", paddingHorizontal: 20, paddingTop: 16, paddingBottom: 24 + insets.bottom }}
      >
        <Pressable onPress={handleCancel} className="items-center rounded-[14px] bg-red-600 py-4">
          <Text className="text-base font-semibold text-white">Oui, annuler</Text>
        </Pressable>
        <Pressable
          onPress={() => router.back()}
          className="items-center rounded-[14px] border border-action py-4"
        >
          <Text className="text-base font-semibold text-action">Garder ma réservation</Text>
        </Pressable>
      </View>
    </View>
  );
}
