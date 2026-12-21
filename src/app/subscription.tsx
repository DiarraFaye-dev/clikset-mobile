import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft } from "lucide-react-native";
import { formatFcfa } from "../constants/stations";

const STATIONS = ["Avenir Lavage", "Thiaroye Route", "Rufisque Marché"];
const SERVICES = ["Extérieur", "Intérieur", "Aspirateur", "Complet"];
const VEHICLES = ["Audi Q8 · DK 3302 JK", "Moto · DK 5521 AB"];

type Plan = {
  id: string;
  name: string;
  washes: number;
  price: number;
  savings: number;
  popular?: boolean;
};

const PLANS: Plan[] = [
  { id: "decouverte", name: "Découverte", washes: 2, price: 7000, savings: 1000 },
  { id: "pass-auto", name: "Pass Auto", washes: 4, price: 13000, savings: 3000, popular: true },
  { id: "premium", name: "Premium", washes: 8, price: 24000, savings: 8000 },
];

function Chip({ label, isActive, onPress }: { label: string; isActive: boolean; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      className="items-center justify-center rounded-full px-3 py-2"
      style={{
        backgroundColor: isActive ? "#0f1f3d" : "white",
        borderWidth: isActive ? 0 : 1,
        borderColor: "#e1e8f5",
      }}
    >
      <Text className="text-xs font-semibold" style={{ color: isActive ? "white" : "#5b6b82" }}>
        {label}
      </Text>
    </Pressable>
  );
}

export default function SubscriptionScreen() {
  const insets = useSafeAreaInsets();
  const [station, setStation] = useState(STATIONS[0]);
  const [selectedServices, setSelectedServices] = useState<Set<string>>(new Set(["Extérieur", "Aspirateur"]));
  const [vehicle, setVehicle] = useState(VEHICLES[0]);
  const [selectedPlanId, setSelectedPlanId] = useState(PLANS.find((plan) => plan.popular)!.id);

  const toggleService = (service: string) => {
    setSelectedServices((prev) => {
      const next = new Set(prev);
      if (next.has(service)) next.delete(service);
      else next.add(service);
      return next;
    });
  };

  const servicesLabel = SERVICES.filter((service) => selectedServices.has(service)).join(" + ") || "—";

  const choosePlan = (plan: Plan) => {
    router.push({
      pathname: "/subscription/payment",
      params: {
        planId: plan.id,
        planName: plan.name,
        washes: String(plan.washes),
        price: String(plan.price),
        station,
        services: servicesLabel,
        vehicle,
      },
    });
  };

  const selectedPlan = PLANS.find((plan) => plan.id === selectedPlanId)!;

  return (
    <View className="flex-1 bg-bg-light">
      <View className="flex-row items-center gap-3" style={{ paddingTop: 8 + insets.top, paddingHorizontal: 20, paddingBottom: 8 }}>
        <Pressable
          onPress={() => router.back()}
          className="h-10 w-10 items-center justify-center rounded-full border border-border-light bg-white active:opacity-80"
        >
          <ChevronLeft size={22} color="#0f1f3d" />
        </Pressable>
        <Text className="flex-1 text-[20px] font-bold text-secondary">Abonnements</Text>
      </View>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 2, paddingBottom: 90, gap: 14 }}
      >
        <Text className="text-[13px] text-text-muted">
          Choisissez votre station et vos services. On calcule la formule pour vous.
        </Text>

        <View className="gap-2">
          <Text className="text-sm font-semibold text-secondary">1 · Station</Text>
          <View className="flex-row flex-wrap gap-2">
            {STATIONS.map((item) => (
              <Chip key={item} label={item} isActive={item === station} onPress={() => setStation(item)} />
            ))}
          </View>
        </View>

        <View className="gap-2">
          <Text className="text-sm font-semibold text-secondary">2 · Services (au choix)</Text>
          <View className="flex-row flex-wrap gap-2">
            {SERVICES.map((item) => (
              <Chip
                key={item}
                label={item}
                isActive={selectedServices.has(item)}
                onPress={() => toggleService(item)}
              />
            ))}
          </View>
        </View>

        <View className="gap-2">
          <Text className="text-sm font-semibold text-secondary">3 · Véhicule</Text>
          <View className="flex-row flex-wrap gap-2">
            {VEHICLES.map((item) => (
              <Chip key={item} label={item} isActive={item === vehicle} onPress={() => setVehicle(item)} />
            ))}
          </View>
        </View>

        <Text className="text-sm font-semibold text-secondary">4 · Votre formule</Text>
        <Text className="-mt-2.5 text-xs text-text-muted">
          {station} · {servicesLabel} · {vehicle.split(" · ")[0]}
        </Text>

        <View className="gap-2.5">
          {PLANS.map((plan) => {
            const isSelected = plan.id === selectedPlanId;
            return (
            <Pressable
              key={plan.id}
              onPress={() => setSelectedPlanId(plan.id)}
              className="flex-row items-center justify-between rounded-2xl px-4 py-3.5"
              style={{
                backgroundColor: isSelected ? "#dbeafe" : "white",
                borderWidth: isSelected ? 2 : 1,
                borderColor: isSelected ? "#2563eb" : "#e1e8f5",
              }}
            >
              <View className="gap-0.5">
                <View className="flex-row items-center gap-2">
                  <Text className="text-base font-semibold text-secondary">{plan.name}</Text>
                  {plan.popular ? (
                    <View className="rounded-full bg-action px-2 py-0.5">
                      <Text className="text-[11px] font-semibold text-white">Populaire</Text>
                    </View>
                  ) : null}
                </View>
                <Text className="text-[13px] text-text-muted">{plan.washes} lavages / mois</Text>
              </View>
              <View className="items-end gap-0.5">
                <Text className="text-lg font-bold text-action">{formatFcfa(plan.price)}</Text>
                <Text className="text-[11px] font-medium text-[#16a34a]">Économisez {formatFcfa(plan.savings)}</Text>
              </View>
            </Pressable>
            );
          })}
        </View>
      </ScrollView>

      <View
        className="absolute left-5 right-5"
        style={{ bottom: 46 + insets.bottom }}
      >
        <Pressable
          onPress={() => choosePlan(selectedPlan)}
          className="items-center justify-center rounded-xl bg-action py-4"
        >
          <Text className="text-[15px] font-semibold text-white">Choisir {selectedPlan.name}</Text>
        </Pressable>
      </View>
    </View>
  );
}
