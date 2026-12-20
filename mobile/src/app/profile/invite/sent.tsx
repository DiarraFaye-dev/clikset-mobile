import { Pressable, Text, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Check } from "lucide-react-native";

export default function InviteSentScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1 bg-bg-light">
      <View className="flex-1 items-center justify-center gap-3" style={{ paddingHorizontal: 20 }}>
        <View className="items-center justify-center rounded-full bg-[#dcfce7]" style={{ width: 96, height: 96 }}>
          <Check size={48} color="#16a34a" strokeWidth={3} />
        </View>
        <Text className="text-center text-2xl font-bold text-secondary">Invitation envoyée</Text>
        <Text className="text-center text-sm text-text-muted">
          Votre proche recevra le lien pour télécharger ClikSet et réserver son premier lavage.
        </Text>
      </View>

      <View
        className="border-t"
        style={{ borderColor: "#e1e8f5", paddingHorizontal: 20, paddingTop: 16, paddingBottom: 20 + insets.bottom }}
      >
        <Pressable
          onPress={() => router.replace("/profile")}
          className="items-center rounded-[14px] bg-action py-4 active:opacity-80"
        >
          <Text className="text-base font-semibold text-white">Retour au profil</Text>
        </Pressable>
      </View>
    </View>
  );
}
