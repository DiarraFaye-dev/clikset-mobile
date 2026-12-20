import { useCallback, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { Image } from "expo-image";
import { router, useFocusEffect } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft } from "lucide-react-native";
import { VEHICLES, VEHICLE_TYPE_LABEL, vehicleInitials, type Vehicle } from "../../constants/vehicles";

export default function ProfileVehiclesScreen() {
  const insets = useSafeAreaInsets();
  const [vehicles, setVehicles] = useState<Vehicle[]>(() => [...VEHICLES]);

  useFocusEffect(
    useCallback(() => {
      setVehicles([...VEHICLES]);
    }, []),
  );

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
        <Text className="flex-1 text-[20px] font-bold text-secondary">Mes véhicules</Text>
      </View>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 10, paddingBottom: 16, gap: 10 }}
      >
        {vehicles.map((vehicle) => (
          <View
            key={vehicle.id}
            className="flex-row items-center gap-3 rounded-2xl border p-3.5"
            style={{
              borderWidth: vehicle.isPrimary ? 1.5 : 1,
              borderColor: vehicle.isPrimary ? "#2563eb" : "#e1e8f5",
              backgroundColor: "white",
            }}
          >
            {vehicle.photo ? (
              <Image
                source={typeof vehicle.photo === "string" ? { uri: vehicle.photo } : vehicle.photo}
                style={{ width: 48, height: 48, borderRadius: 12 }}
                contentFit="cover"
              />
            ) : (
              <View className="items-center justify-center rounded-xl bg-[#dcebff]" style={{ width: 48, height: 48 }}>
                <Text className="text-base font-bold text-action">
                  {vehicle.initials ?? vehicleInitials(vehicle.name)}
                </Text>
              </View>
            )}

            <View className="min-w-0 flex-1 gap-0.5">
              <Text className="text-sm font-semibold text-secondary">{vehicle.name}</Text>
              <Text className="text-xs text-text-muted">
                {vehicle.plate} · {VEHICLE_TYPE_LABEL[vehicle.type]}
              </Text>
            </View>

            {vehicle.isPrimary ? (
              <View className="shrink-0 rounded-full bg-[#dbeafe] px-2.5 py-1">
                <Text className="text-[11px] font-semibold text-action">Principal</Text>
              </View>
            ) : null}
          </View>
        ))}
      </ScrollView>

      <View
        className="border-t"
        style={{ borderColor: "#e1e8f5", paddingHorizontal: 20, paddingTop: 16, paddingBottom: 20 + insets.bottom }}
      >
        <Pressable
          onPress={() => router.push("/profile/vehicles/add")}
          className="items-center justify-center rounded-xl bg-action py-3.5 active:opacity-80"
        >
          <Text className="text-[15px] font-semibold text-white">+ Ajouter un véhicule</Text>
        </Pressable>
      </View>
    </View>
  );
}
