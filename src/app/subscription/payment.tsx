import { useState } from "react";
import { ActivityIndicator, Pressable, Text, View } from "react-native";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft } from "lucide-react-native";
import { formatFcfa } from "../../constants/stations";

const paymentWave = require("../../../assets/images/payment-wave.png") as number;
const paymentOrangeMoney = require("../../../assets/images/payment-orange-money.png") as number;

type PaymentMethodId = "wave" | "orange";

const PAYMENT_METHODS: { id: PaymentMethodId; name: string; subtitle: string }[] = [
  { id: "wave", name: "Wave", subtitle: "Recommandé · paiement mobile" },
  { id: "orange", name: "Orange Money", subtitle: "Paiement mobile" },
];

export default function SubscriptionPaymentScreen() {
  const insets = useSafeAreaInsets();
  const { planName, washes, price, station, services, vehicle } = useLocalSearchParams<{
    planId: string;
    planName: string;
    washes: string;
    price: string;
    station: string;
    services: string;
    vehicle: string;
  }>();

  const [method, setMethod] = useState<PaymentMethodId>("wave");
  const [paying, setPaying] = useState(false);

  const priceAmount = Number(price ?? 0);

  const handlePay = () => {
    if (paying) return;
    setPaying(true);
    setTimeout(() => {
      setPaying(false);
      const selected = PAYMENT_METHODS.find((item) => item.id === method)!;
      router.replace({
        pathname: "/subscription/activated",
        params: {
          planName: planName ?? "",
          washes: washes ?? "0",
          price: String(priceAmount),
          method: selected.name,
        },
      });
    }, 900);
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
        <Text className="flex-1 text-[20px] font-bold text-secondary">Paiement de l&apos;abonnement</Text>
      </View>

      <View className="flex-1" style={{ paddingHorizontal: 20, paddingTop: 4, gap: 14 }}>
        <View className="gap-1 rounded-2xl bg-[#25285a] px-4 py-3.5">
          <Text className="text-[11px] font-semibold text-[#60a5fa]">ABONNEMENT MENSUEL</Text>
          <Text className="text-[17px] font-bold text-white">
            {planName} · {washes} lavages / mois
          </Text>
        </View>

        <View className="gap-2.5 rounded-2xl border border-border-light bg-white p-4">
          <View className="flex-row items-center gap-2">
            <Text className="flex-1 text-sm text-text-muted">Formule</Text>
            <Text className="text-sm font-semibold text-secondary">
              {planName} · {washes} lavages
            </Text>
          </View>
          <View className="h-px bg-border-light" />
          <View className="flex-row items-center gap-2">
            <Text className="flex-1 text-sm text-text-muted">Station</Text>
            <Text className="text-sm font-semibold text-secondary">{station}</Text>
          </View>
          <View className="h-px bg-border-light" />
          <View className="flex-row items-center gap-2">
            <Text className="flex-1 text-sm text-text-muted">Services</Text>
            <Text className="text-sm font-semibold text-secondary">{services}</Text>
          </View>
          <View className="h-px bg-border-light" />
          <View className="flex-row items-center gap-2">
            <Text className="flex-1 text-sm text-text-muted">Véhicule</Text>
            <Text className="text-sm font-semibold text-secondary">{vehicle}</Text>
          </View>
          <View className="h-px bg-border-light" />
          <View className="flex-row items-center gap-2">
            <Text className="flex-1 text-sm text-text-muted">Renouvellement</Text>
            <Text className="text-sm font-semibold text-secondary">Chaque mois</Text>
          </View>
          <View className="h-px bg-border-light" />
          <View className="flex-row items-center gap-2">
            <Text className="flex-1 text-sm text-text-muted">Total par mois</Text>
            <Text className="text-sm font-bold text-action">{formatFcfa(priceAmount)}</Text>
          </View>
        </View>

        <Text className="text-[15px] font-semibold text-secondary">Moyen de paiement</Text>

        <View className="gap-2">
          {PAYMENT_METHODS.map((item) => {
            const isSelected = item.id === method;
            return (
              <Pressable
                key={item.id}
                onPress={() => setMethod(item.id)}
                className="flex-row items-center gap-3 rounded-[14px] border px-3.5 py-3"
                style={{
                  borderWidth: isSelected ? 1.5 : 1,
                  borderColor: isSelected ? "#2563eb" : "#e1e8f5",
                  backgroundColor: isSelected ? "#dcebff" : "white",
                }}
              >
                <View
                  className="items-center justify-center overflow-hidden rounded-xl border border-border-light bg-white"
                  style={{ width: 40, height: 40 }}
                >
                  <Image
                    source={item.id === "wave" ? paymentWave : paymentOrangeMoney}
                    style={{ width: 40, height: 40 }}
                    contentFit={item.id === "wave" ? "cover" : "contain"}
                  />
                </View>

                <View className="flex-1 gap-0.5">
                  <Text className="text-[15px] font-semibold text-secondary">{item.name}</Text>
                  <Text className="text-xs text-text-muted">{item.subtitle}</Text>
                </View>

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

        <Text className="text-center text-xs text-text-muted">
          Prélèvement chaque mois · résiliable à tout moment depuis votre profil.
        </Text>
      </View>

      <View
        className="border-t"
        style={{ borderColor: "#e1e8f5", paddingHorizontal: 20, paddingTop: 16, paddingBottom: 20 + insets.bottom }}
      >
        <Pressable
          disabled={paying}
          onPress={handlePay}
          className="flex-row items-center justify-center gap-2 rounded-[14px] py-4"
          style={{ backgroundColor: paying ? "#93b4f2" : "#2563eb" }}
        >
          {paying ? <ActivityIndicator color="white" /> : null}
          <Text className="text-base font-semibold text-white">
            {paying ? "Activation en cours..." : `Payer ${formatFcfa(priceAmount)} et activer`}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
