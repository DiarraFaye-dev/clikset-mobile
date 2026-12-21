import { useState } from "react";
import { Platform, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft, Camera, Car } from "lucide-react-native";
import { PhotoSourceSheet } from "../../../components/PhotoSourceSheet";
import { Toast } from "../../../components/Toast";
import { addVehicle, VEHICLE_TYPE_LABEL, type VehicleType } from "../../../constants/vehicles";
import { useToast } from "../../../hooks/useToast";

const TYPES: VehicleType[] = ["moto", "auto", "minibus"];

export default function AddVehicleScreen() {
  const insets = useSafeAreaInsets();
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [type, setType] = useState<VehicleType | null>(null);
  const [name, setName] = useState("");
  const [plate, setPlate] = useState("");
  const [sheetVisible, setSheetVisible] = useState(false);
  const { message, showToast } = useToast();

  const goBack = () => router.back();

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
      if (!result.canceled) setPhotoUri(result.assets[0].uri);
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
      if (!result.canceled) setPhotoUri(result.assets[0].uri);
    } catch {
      showToast("Impossible de prendre la photo, réessayez");
    }
  };

  const canSave = type !== null && name.trim().length > 0 && plate.trim().length > 0;

  const handleSave = () => {
    if (!canSave || !type) return;
    addVehicle({ name: name.trim(), plate: plate.trim(), type, photo: photoUri ?? undefined });
    router.back();
  };

  return (
    <>
      <View className="flex-1 bg-bg-light">
        <View
          className="flex-row items-center gap-3"
          style={{ paddingTop: 8 + insets.top, paddingHorizontal: 20, paddingBottom: 8 }}
        >
          <Pressable
            onPress={goBack}
            className="h-10 w-10 items-center justify-center rounded-full border border-border-light bg-white active:opacity-80"
          >
            <ChevronLeft size={22} color="#0f1f3d" />
          </Pressable>
          <Text className="flex-1 text-[20px] font-bold text-secondary">Ajouter un véhicule</Text>
        </View>

        <ScrollView
          className="flex-1"
          contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 10, paddingBottom: 16, gap: 16 }}
        >
          <View className="gap-2">
            <Text className="text-sm font-semibold text-secondary">Photo du véhicule</Text>
            <View
              className="items-center justify-center overflow-hidden rounded-2xl border border-dashed"
              style={{ height: 150, borderColor: "#c7d4e8", backgroundColor: "#eaf0fb" }}
            >
              {photoUri ? (
                <Image
                  source={{ uri: photoUri }}
                  style={{ position: "absolute", width: "100%", height: "100%" }}
                  contentFit="cover"
                />
              ) : (
                <View className="items-center gap-1.5">
                  <Car size={28} color="#93b4f2" />
                  <Text className="text-xs text-text-muted">Aucune photo ajoutée</Text>
                </View>
              )}
              <View className={photoUri ? "absolute inset-0 items-center justify-center" : "mt-3"}>
                <Pressable
                  onPress={() => setSheetVisible(true)}
                  className="flex-row items-center gap-2 rounded-full bg-white px-4 py-2.5 active:opacity-80"
                  style={{
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: photoUri ? 0.15 : 0,
                    shadowRadius: 6,
                    elevation: photoUri ? 2 : 0,
                  }}
                >
                  <Camera size={16} color="#0f1f3d" />
                  <Text className="text-[13px] font-semibold text-secondary">
                    {photoUri ? "Changer la photo" : "Ajouter une photo"}
                  </Text>
                </Pressable>
              </View>
            </View>
          </View>

          <View className="gap-2">
            <Text className="text-sm font-semibold text-secondary">Type de véhicule</Text>
            <View className="flex-row gap-2">
              {TYPES.map((item) => {
                const isSelected = item === type;
                return (
                  <Pressable
                    key={item}
                    onPress={() => setType(item)}
                    className="flex-1 items-center justify-center rounded-xl py-3"
                    style={{
                      backgroundColor: isSelected ? "#dbeafe" : "white",
                      borderWidth: isSelected ? 1.5 : 1,
                      borderColor: isSelected ? "#2563eb" : "#e1e8f5",
                    }}
                  >
                    <Text
                      className="text-sm font-semibold"
                      style={{ color: isSelected ? "#2563eb" : "#5b6b82" }}
                    >
                      {VEHICLE_TYPE_LABEL[item]}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <View className="gap-2">
            <Text className="text-sm font-semibold text-secondary">Marque et modèle</Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Ex. Mercedes Sprinter"
              placeholderTextColor="#94a3b8"
              className="rounded-xl border border-border-light bg-white px-4 py-3.5 text-[15px] text-secondary"
            />
          </View>

          <View className="gap-2">
            <Text className="text-sm font-semibold text-secondary">Plaque d&rsquo;immatriculation</Text>
            <TextInput
              value={plate}
              onChangeText={setPlate}
              placeholder="Ex. DK 5521 EF"
              placeholderTextColor="#94a3b8"
              autoCapitalize="characters"
              className="rounded-xl border border-border-light bg-white px-4 py-3.5 text-[15px] text-secondary"
            />
          </View>
        </ScrollView>

        <View
          className="border-t"
          style={{ borderColor: "#e1e8f5", paddingHorizontal: 20, paddingTop: 16, paddingBottom: 20 + insets.bottom }}
        >
          <Pressable
            disabled={!canSave}
            onPress={handleSave}
            className="items-center rounded-[14px] py-4"
            style={{ backgroundColor: !canSave ? "#93b4f2" : "#2563eb" }}
          >
            <Text className="text-base font-semibold text-white">Enregistrer le véhicule</Text>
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
