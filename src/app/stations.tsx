import { useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { Image } from "expo-image";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft, Clock, MapPin, Search, Star } from "lucide-react-native";
import { BottomNav } from "../components/BottomNav";
import { Toast } from "../components/Toast";
import { PinIcon } from "../components/icons";
import { useToast } from "../hooks/useToast";
import { AVAILABILITY_LABEL, STATIONS } from "../constants/stations";

export default function StationsScreen() {
  const insets = useSafeAreaInsets();
  const { message, showToast } = useToast();
  const [query, setQuery] = useState("");

  return (
    <>
      <View className="flex-1 bg-bg-light">
        <View className="gap-2" style={{ paddingTop: 8 + insets.top, paddingHorizontal: 20 }}>
          <View className="flex-row items-center gap-3">
            <Pressable
              onPress={() => router.back()}
              className="h-10 w-10 items-center justify-center rounded-full border border-border-light bg-white active:opacity-80"
            >
              <ChevronLeft size={22} color="#0f1f3d" />
            </Pressable>
            <Text className="flex-1 text-[20px] font-bold text-secondary">Choisir une station</Text>
          </View>

          <View className="flex-row items-center gap-1.5">
            <MapPin size={16} color="#5b6b82" />
            <Text className="text-sm font-medium text-text-muted">Pikine, Dakar</Text>
          </View>
        </View>

        <ScrollView
          className="flex-1"
          contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 10, paddingBottom: 16, gap: 16 }}
        >
          <View className="flex-row items-center gap-2.5 rounded-[14px] border border-border-light bg-white px-4 py-3.5">
            <Search size={20} color="#94a3b8" />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Rechercher une station ou un quartier"
              placeholderTextColor="#94a3b8"
              className="flex-1 text-sm text-secondary"
            />
          </View>

          <View className="flex-row">
            <Pressable
              onPress={() => showToast("Filtres à venir")}
              className="flex-row items-center gap-1.5 rounded-full border border-action bg-action px-[11px] py-2 active:opacity-80"
            >
              <PinIcon size={14} color="white" />
              <Text className="text-[13px] font-medium text-white">Plus proche</Text>
            </Pressable>
          </View>

          <Text className="text-[15px] font-semibold text-secondary">Stations à proximité</Text>

          {STATIONS.map((station) => (
            <Pressable
              key={station.id}
              onPress={() => router.push(`/stations/${station.id}`)}
              className="gap-2.5 rounded-2xl border border-border-light bg-white p-4 active:opacity-90"
            >
              <Image
                source={station.photo}
                style={{ width: "100%", height: 110, borderRadius: 12 }}
                contentFit="cover"
              />

              <View className="flex-row items-center gap-2">
                <Text className="flex-1 text-base font-semibold text-secondary">{station.name}</Text>
                <View
                  className={`rounded-[10px] px-2 py-[3px] ${
                    station.availability === "available" ? "bg-[#dcfce7]" : "bg-[#fef3c7]"
                  }`}
                >
                  <Text
                    className={`text-[11px] font-semibold ${
                      station.availability === "available" ? "text-[#16a34a]" : "text-[#d97706]"
                    }`}
                  >
                    {AVAILABILITY_LABEL[station.availability]}
                  </Text>
                </View>
              </View>

              <View className="flex-row items-center gap-1.5">
                <MapPin size={14} color="#5b6b82" />
                <Text className="text-[13px] text-text-muted">{station.distanceKm}</Text>
                <View className="w-2.5" />
                <Clock size={14} color="#5b6b82" />
                <Text className="text-[13px] text-text-muted">{station.waitMinutes}</Text>
              </View>

              <View className="flex-row items-center gap-1.5">
                <Text className="flex-1 text-[15px] font-semibold text-action">{station.priceFrom}</Text>
                <Star size={14} color="#f59e0b" fill="#f59e0b" />
                <Text className="text-[13px] font-medium text-secondary">{station.rating}</Text>
              </View>
            </Pressable>
          ))}
        </ScrollView>

        <View className="shrink-0 items-center px-5" style={{ paddingTop: 16, paddingBottom: 24 + insets.bottom }}>
          <BottomNav active="bookings" onPlaceholder={showToast} />
        </View>
      </View>

      <Toast message={message} />
    </>
  );
}
