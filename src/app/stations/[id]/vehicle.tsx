import { useCallback, useState } from "react";
import { Platform, Pressable, ScrollView, Text, View } from "react-native";
import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import { router, useFocusEffect, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft } from "lucide-react-native";
import { PhotoSourceSheet } from "../../../components/PhotoSourceSheet";
import { Toast } from "../../../components/Toast";
import { formatFcfa, getStationById } from "../../../constants/stations";
import { VEHICLES, addVehicleFromPhoto, vehicleInitials, type Vehicle } from "../../../constants/vehicles";
import { useToast } from "../../../hooks/useToast";

export default function VehicleScreen() {
  const insets = useSafeAreaInsets();
  const { id, services, dateTime, total } = useLocalSearchParams<{
    id: string;
    services?: string;
    dateTime?: string;
    total?: string;
  }>();
  const station = getStationById(id);

  const [vehicles, setVehicles] = useState<Vehicle[]>(() => [...VEHICLES]);
  const [selectedId, setSelectedId] = useState<string | undefined>(() => VEHICLES[0]?.id);
  const [sheetVisible, setSheetVisible] = useState(false);
  const { message, showToast } = useToast();

  useFocusEffect(
    useCallback(() => {
      setVehicles([...VEHICLES]);
      setSelectedId((current) => current ?? VEHICLES[VEHICLES.length - 1]?.id);
    }, []),
  );

  if (!station) {
    return (
      <View className="flex-1 items-center justify-center bg-bg-light">
        <Text className="text-secondary">Station introuvable</Text>
      </View>
    );
  }

  const goBack = () => router.push(`/stations/${station.id}/book`);

  const handleContinue = () => {
    const vehicle = vehicles.find((item) => item.id === selectedId);
    if (!vehicle) return;
    router.push({
      pathname: "/stations/[id]/payment",
      params: {
        id: station.id,
        services: services ?? "",
        dateTime: dateTime ?? "",
        total: total ?? "0",
        vehicle: `${vehicle.name} · ${vehicle.plate}`,
      },
    });
  };

  const addFromUri = (uri: string) => {
    const newId = addVehicleFromPhoto(uri);
    setVehicles([...VEHICLES]);
    setSelectedId(newId);
  };

  // On web, the crop UI decodes the full-resolution photo into a canvas —
  // some Android phones can't allocate enough memory for that, so skip it there.
  const allowsEditing = Platform.OS !== "web";

  const pickFromLibrary = async () => {
    try {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) return;
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing,
        aspect: [4, 3],
        quality: 0.8,
      });
      if (!result.canceled) addFromUri(result.assets[0].uri);
    } catch {
      showToast("Impossible de charger la photo, réessayez");
    }
  };

  const pickFromCamera = async () => {
    try {
      const permission = await ImagePicker.requestCameraPermissionsAsync();
      if (!permission.granted) return;
      const result = await ImagePicker.launchCameraAsync({
        allowsEditing,
        aspect: [4, 3],
        quality: 0.8,
      });
      if (!result.canceled) addFromUri(result.assets[0].uri);
    } catch {
      showToast("Impossible de prendre la photo, réessayez");
    }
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
          <Text className="flex-1 text-[20px] font-bold text-secondary">Choisir le véhicule</Text>
        </View>

        <ScrollView
          className="flex-1"
          contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 10, paddingBottom: 16, gap: 10 }}
        >
          {vehicles.length === 0 ? (
            <Pressable onPress={() => router.push("/profile/vehicles/add")} className="self-start py-1 active:opacity-70">
              <Text className="text-[16px] font-semibold text-action">+ Ajouter votre véhicule</Text>
            </Pressable>
          ) : (
            <>
              <Text className="text-sm text-text-muted">
                Vous avez {vehicles.length} voiture{vehicles.length > 1 ? "s" : ""} enregistrée
                {vehicles.length > 1 ? "s" : ""}. Choisissez celle à laver avant de payer.
              </Text>

              <View className="gap-2.5">
                {vehicles.map((vehicle) => {
                  const isSelected = vehicle.id === selectedId;
                  return (
                    <Pressable
                      key={vehicle.id}
                      onPress={() => setSelectedId(vehicle.id)}
                      className="flex-row items-center gap-3 rounded-2xl border p-3.5"
                      style={{
                        borderWidth: isSelected ? 1.5 : 1,
                        borderColor: isSelected ? "#2563eb" : "#e1e8f5",
                        backgroundColor: isSelected ? "#dcebff" : "white",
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

                      <View className="flex-1 gap-0.5">
                        <Text className="text-sm font-semibold text-secondary">{vehicle.name}</Text>
                        <Text className="text-xs text-text-muted">{vehicle.plate} · Auto</Text>
                      </View>

                      {vehicle.isPrimary ? (
                        <View className="rounded-full bg-[#dbeafe] px-2 py-[3px]">
                          <Text className="text-[11px] font-semibold text-action">Principal</Text>
                        </View>
                      ) : null}

                      <View
                        className="items-center justify-center rounded-full"
                        style={{
                          width: 22,
                          height: 22,
                          borderWidth: 2,
                          borderColor: isSelected ? "#2563eb" : "#94a3b8",
                          backgroundColor: "white",
                        }}
                      >
                        {isSelected ? <View className="rounded-full bg-action" style={{ width: 11, height: 11 }} /> : null}
                      </View>
                    </Pressable>
                  );
                })}
              </View>

              <Pressable onPress={() => setSheetVisible(true)} className="self-start py-1 active:opacity-70">
                <Text className="text-[13px] font-semibold text-action">+ Ajouter un autre véhicule</Text>
              </Pressable>
            </>
          )}

          <View className="gap-2.5 rounded-2xl border border-border-light bg-white p-4">
            <Text className="text-sm font-semibold text-secondary">Votre réservation</Text>
            <View className="flex-row items-center justify-between">
              <Text className="text-sm text-text-muted">Services</Text>
              <Text className="text-sm font-semibold text-secondary">{services ?? "—"}</Text>
            </View>
            <View className="flex-row items-center justify-between">
              <Text className="text-sm text-text-muted">Date et heure</Text>
              <Text className="text-sm font-semibold text-secondary">{dateTime ?? "—"}</Text>
            </View>
            <View className="flex-row items-center justify-between">
              <Text className="text-sm text-text-muted">Total</Text>
              <Text className="text-sm font-bold text-action">{total ? formatFcfa(Number(total)) : "—"}</Text>
            </View>
          </View>
        </ScrollView>

        <View
          className="border-t"
          style={{ borderColor: "#e1e8f5", paddingHorizontal: 20, paddingTop: 16, paddingBottom: 20 + insets.bottom }}
        >
          <View className="flex-row items-center justify-between pb-3">
            <Text className="text-sm text-text-muted">Total</Text>
            <Text className="text-base font-bold text-action">{total ? formatFcfa(Number(total)) : "—"}</Text>
          </View>
          <Pressable
            disabled={!selectedId}
            onPress={handleContinue}
            className="items-center rounded-[14px] py-4"
            style={{ backgroundColor: !selectedId ? "#93b4f2" : "#2563eb" }}
          >
            <Text className="text-base font-semibold text-white">Continuer vers le paiement</Text>
          </Pressable>
          <Pressable onPress={goBack} className="mt-3 items-center active:opacity-70">
            <Text className="text-sm font-semibold text-red-600">Annuler la réservation</Text>
          </Pressable>
        </View>
      </View>

      <PhotoSourceSheet
        visible={sheetVisible}
        onClose={() => setSheetVisible(false)}
        onPickCamera={() => {
          setSheetVisible(false);
          pickFromCamera();
        }}
        onPickLibrary={() => {
          setSheetVisible(false);
          pickFromLibrary();
        }}
      />

      <Toast message={message} />
    </>
  );
}
