import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft } from "lucide-react-native";
import { LavageCompletSheet } from "../../../components/LavageCompletSheet";
import {
  COMPLETE_SAVINGS,
  DATES,
  SERVICE_SHORT_LABEL,
  SERVICES,
  TIME_SLOTS,
  formatFcfa,
  getStationById,
  type ServiceId,
} from "../../../constants/stations";

const BOOKING_SERVICE_ORDER: ServiceId[] = ["exterior", "interior", "vacuum", "complete"];
const BOOKING_SERVICES = BOOKING_SERVICE_ORDER.map(
  (id) => SERVICES.find((service) => service.id === id)!,
);

export default function BookingScreen() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const station = getStationById(id);

  const [selectedServices, setSelectedServices] = useState<Set<ServiceId>>(new Set(["exterior", "vacuum"]));
  const [selectedDate, setSelectedDate] = useState(DATES[0].id);
  const [selectedSlot, setSelectedSlot] = useState("10:00");
  const [sheetVisible, setSheetVisible] = useState(false);

  if (!station) {
    return (
      <View className="flex-1 items-center justify-center bg-bg-light">
        <Text className="text-secondary">Station introuvable</Text>
      </View>
    );
  }

  const toggleService = (serviceId: ServiceId) => {
    setSelectedServices((prev) => {
      if (serviceId === "complete") {
        return prev.has("complete") ? new Set() : new Set<ServiceId>(["complete"]);
      }
      const next = new Set(prev);
      next.delete("complete");
      if (next.has(serviceId)) next.delete(serviceId);
      else next.add(serviceId);
      return next;
    });
  };

  const completeService = SERVICES.find((service) => service.id === "complete")!;
  const total = selectedServices.has("complete")
    ? completeService.price
    : SERVICES.filter((service) => selectedServices.has(service.id)).reduce((sum, service) => sum + service.price, 0);

  const goBack = () => router.push(`/stations/${station.id}`);

  const handleContinue = () => {
    const servicesLabel = selectedServices.has("complete")
      ? SERVICE_SHORT_LABEL.complete
      : BOOKING_SERVICES.filter((service) => selectedServices.has(service.id))
          .map((service) => SERVICE_SHORT_LABEL[service.id])
          .join(" + ");
    const dateLabel = DATES.find((date) => date.id === selectedDate)!.fullLabel;

    router.push({
      pathname: "/stations/[id]/vehicle",
      params: {
        id: station.id,
        services: servicesLabel,
        dateTime: `${dateLabel} · ${selectedSlot}`,
        total: String(total),
      },
    });
  };

  return (
    <>
      <View className="flex-1 bg-bg-light">
        <View className="flex-row items-center gap-3" style={{ paddingTop: 8 + insets.top, paddingHorizontal: 20, paddingBottom: 8 }}>
          <Pressable
            onPress={goBack}
            className="h-10 w-10 items-center justify-center rounded-full border border-border-light bg-white active:opacity-80"
          >
            <ChevronLeft size={22} color="#0f1f3d" />
          </Pressable>
          <Text className="flex-1 text-[20px] font-bold text-secondary">Réserver un créneau</Text>
        </View>

        <ScrollView
          className="flex-1"
          contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 10, paddingBottom: 16, gap: 10 }}
        >
          <Text className="text-[15px] font-semibold text-secondary">Services · plusieurs choix possibles</Text>

          <View className="gap-2">
            {BOOKING_SERVICES.map((service) => {
              const isSelected = selectedServices.has(service.id);
              const isComplete = service.id === "complete";
              return (
                <Pressable
                  key={service.id}
                  onPress={() => toggleService(service.id)}
                  className="flex-row items-center gap-3 rounded-[14px] border"
                  style={{
                    paddingHorizontal: 14,
                    paddingVertical: isComplete ? 9 : 12,
                    borderWidth: isSelected ? 1.5 : 1,
                    borderColor: isSelected ? "#2563eb" : "#e1e8f5",
                    backgroundColor: isSelected ? "#dcebff" : "white",
                  }}
                >
                  <View
                    className="shrink-0 items-center justify-center rounded-[6px]"
                    style={{
                      width: 22,
                      height: 22,
                      borderWidth: 1.5,
                      borderColor: isSelected ? "#2563eb" : "#94a3b8",
                      backgroundColor: isSelected ? "#2563eb" : "white",
                    }}
                  >
                    {isSelected ? <Text className="text-xs font-bold text-white">✓</Text> : null}
                  </View>
                  <View className="flex-1 gap-0.5">
                    <Text className="text-[15px] font-semibold text-secondary">{service.name}</Text>
                    {isComplete ? (
                      <Text className="text-[13px] text-text-muted">{service.detail}</Text>
                    ) : null}
                  </View>
                  <View className="items-end" style={{ width: 100 }}>
                    <Text className="text-[15px] font-semibold text-action">{formatFcfa(service.price)}</Text>
                    {isComplete ? (
                      <Text className="text-[13px] font-medium text-[#17a34a]">
                        Économie {formatFcfa(COMPLETE_SAVINGS)}
                      </Text>
                    ) : null}
                  </View>
                </Pressable>
              );
            })}
          </View>

          <Pressable onPress={() => setSheetVisible(true)} className="self-start py-1 active:opacity-70">
            <Text className="text-xs font-semibold text-action">Voir le détail du lavage complet ›</Text>
          </Pressable>

          <Text className="mt-4 text-[15px] font-semibold text-secondary">Date</Text>
          <View className="flex-row gap-2">
            {DATES.map((date) => {
              const isSelected = date.id === selectedDate;
              return (
                <Pressable
                  key={date.id}
                  onPress={() => setSelectedDate(date.id)}
                  className="flex-1 items-center gap-0.5 rounded-xl border py-2.5"
                  style={{ borderColor: isSelected ? "#2563eb" : "#e1e8f5", backgroundColor: isSelected ? "#2563eb" : "white" }}
                >
                  <Text className={`text-xs font-medium ${isSelected ? "text-white" : "text-text-muted"}`}>
                    {date.label}
                  </Text>
                  <Text className={`text-[18px] font-bold ${isSelected ? "text-white" : "text-secondary"}`}>
                    {date.day}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <Text className="mt-4 text-[15px] font-semibold text-secondary">Créneau</Text>
          <View className="gap-2">
            <View className="flex-row gap-2">
              {TIME_SLOTS.slice(0, 3).map((slot) => (
                <TimeSlotButton key={slot.id} slot={slot} isSelected={slot.id === selectedSlot} onPress={setSelectedSlot} />
              ))}
            </View>
            <View className="flex-row gap-2">
              {TIME_SLOTS.slice(3, 6).map((slot) => (
                <TimeSlotButton key={slot.id} slot={slot} isSelected={slot.id === selectedSlot} onPress={setSelectedSlot} />
              ))}
            </View>
          </View>
        </ScrollView>

        <View
          className="border-t"
          style={{ borderColor: "#e1e8f5", paddingHorizontal: 20, paddingTop: 15, paddingBottom: 20 + insets.bottom }}
        >
          <View className="flex-row items-center justify-between pb-4">
            <Text className="text-sm text-text-muted">Total</Text>
            <Text className="text-base font-bold text-action">{formatFcfa(total)}</Text>
          </View>
          <Pressable
            disabled={selectedServices.size === 0}
            onPress={handleContinue}
            className="items-center rounded-[14px] py-4"
            style={{ backgroundColor: selectedServices.size === 0 ? "#93b4f2" : "#2563eb" }}
          >
            <Text className="text-base font-semibold text-white">Continuer vers le paiement</Text>
          </Pressable>
          <Pressable onPress={goBack} className="mt-3 items-center active:opacity-70">
            <Text className="text-sm font-semibold text-red-600">Annuler la réservation</Text>
          </Pressable>
        </View>
      </View>

      <LavageCompletSheet
        visible={sheetVisible}
        price={completeService.price}
        onClose={() => setSheetVisible(false)}
        onChoose={() => {
          setSelectedServices(new Set(["complete"]));
          setSheetVisible(false);
        }}
      />
    </>
  );
}

function TimeSlotButton({
  slot,
  isSelected,
  onPress,
}: {
  slot: { id: string; available: boolean };
  isSelected: boolean;
  onPress: (id: string) => void;
}) {
  return (
    <Pressable
      disabled={!slot.available}
      onPress={() => onPress(slot.id)}
      className="flex-1 items-center justify-center rounded-xl border py-3"
      style={{
        borderColor: isSelected ? "#2563eb" : "#e1e8f5",
        backgroundColor: isSelected ? "#2563eb" : slot.available ? "white" : "#edf1fa",
      }}
    >
      <Text
        className="text-sm font-semibold"
        style={{ color: isSelected ? "white" : slot.available ? "#0f1f3d" : "#94a3b8" }}
      >
        {slot.id}
      </Text>
    </Pressable>
  );
}
