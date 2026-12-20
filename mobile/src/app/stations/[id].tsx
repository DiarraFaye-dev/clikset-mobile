import { Pressable, ScrollView, Text, View } from "react-native";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft, Clock, MapPin, Star } from "lucide-react-native";
import { BottomNav } from "../../components/BottomNav";
import { Toast } from "../../components/Toast";
import { useToast } from "../../hooks/useToast";
import {
  formatFcfa,
  getStationById,
  SERVICES,
  STATION_CITY,
  STATION_OPENING_HOURS,
  STATION_REVIEW_COUNT,
} from "../../constants/stations";

export default function StationDetailScreen() {
  const insets = useSafeAreaInsets();
  const { message, showToast } = useToast();
  const { id } = useLocalSearchParams<{ id: string }>();
  const station = getStationById(id);

  if (!station) {
    return (
      <View className="flex-1 items-center justify-center bg-bg-light">
        <Text className="text-secondary">Station introuvable</Text>
      </View>
    );
  }

  const goToBooking = () => router.push(`/stations/${station.id}/book`);

  return (
    <>
      <View className="flex-1 bg-bg-light">
        <View className="flex-row items-center gap-3" style={{ paddingTop: 8 + insets.top, paddingHorizontal: 20, paddingBottom: 8 }}>
          <Pressable
            onPress={() => router.push("/stations")}
            className="h-10 w-10 items-center justify-center rounded-full border border-border-light bg-white active:opacity-80"
          >
            <ChevronLeft size={22} color="#0f1f3d" />
          </Pressable>
          <Text className="flex-1 text-[20px] font-bold text-secondary" numberOfLines={1}>
            {station.name}
          </Text>
        </View>

        <ScrollView
          className="flex-1"
          contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 10, paddingBottom: 16, gap: 16 }}
        >
          <Image
            source={station.photo}
            style={{ width: "100%", height: 140, borderRadius: 16 }}
            contentFit="cover"
          />

          <View className="gap-2">
            <View className="flex-row items-center gap-1.5">
              <Star size={15} color="#f59e0b" fill="#f59e0b" />
              <Text className="text-[13px] font-medium text-secondary">
                {station.rating} · {STATION_REVIEW_COUNT} avis
              </Text>
            </View>
            <View className="flex-row items-center gap-1.5">
              <MapPin size={14} color="#5b6b82" />
              <Text className="text-[13px] text-text-muted">{STATION_CITY}</Text>
            </View>
          </View>

          <View className="flex-row gap-2.5">
            <View className="rounded-full bg-action px-3 py-1.5">
              <Text className="text-[13px] font-medium text-white">{STATION_OPENING_HOURS}</Text>
            </View>
            <View className="flex-row items-center gap-1.5 rounded-full border border-border-light bg-white px-3 py-1.5">
              <Clock size={14} color="#5b6b82" />
              <Text className="text-[13px] font-medium text-secondary">{station.waitMinutes}</Text>
            </View>
          </View>

          <View className="gap-3 rounded-2xl border border-border-light bg-white p-4">
            <Text className="text-[15px] font-semibold text-secondary">Services & tarifs</Text>

            {SERVICES.map((service) => (
              <Pressable
                key={service.id}
                onPress={goToBooking}
                className="flex-row items-center gap-3 border-t border-border-light pt-3 first:border-t-0 first:pt-0 active:opacity-80"
              >
                <View className="flex-1 gap-0.5">
                  <Text className="text-[15px] font-medium text-secondary">{service.name}</Text>
                  {service.detail ? (
                    <Text className="text-[13px] text-text-muted">{service.detail}</Text>
                  ) : null}
                </View>
                <Text className="text-[15px] font-semibold text-action">{formatFcfa(service.price)}</Text>
              </Pressable>
            ))}
          </View>
        </ScrollView>

        <View style={{ paddingHorizontal: 20, paddingTop: 12, paddingBottom: 12 }}>
          <Pressable
            onPress={goToBooking}
            className="items-center rounded-2xl bg-action py-4 active:opacity-90"
          >
            <Text className="text-base font-semibold text-white">Réserver un créneau</Text>
          </Pressable>
        </View>

        <View className="shrink-0 items-center px-5" style={{ paddingBottom: 24 + insets.bottom }}>
          <BottomNav active="bookings" onPlaceholder={showToast} />
        </View>
      </View>

      <Toast message={message} />
    </>
  );
}
