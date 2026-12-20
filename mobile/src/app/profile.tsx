import type { ReactNode } from "react";
import { useCallback, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { router, useFocusEffect } from "expo-router";
import {
  Car,
  ChevronRight,
  CreditCard,
  Globe,
  HelpCircle,
  LogOut,
  Share2,
  Ticket,
} from "lucide-react-native";
import { AppScreenLayout } from "../components/AppScreenLayout";
import { Toast } from "../components/Toast";
import { CURRENT_USER_PHONE_DISPLAY, getCurrentUserName } from "../constants/currentUser";
import { formatFcfa } from "../constants/stations";
import { useToast } from "../hooks/useToast";

const ACTIVE_PLAN = { name: "Pass Auto", washes: 4, used: 2, renewal: "15 déc.", price: 10000 };

function initialsOf(firstName: string, lastName: string) {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
}

type MenuItem = {
  key: string;
  label: string;
  icon: (color: string) => ReactNode;
  onPress: () => void;
};

export default function ProfileScreen() {
  const { message, showToast } = useToast();
  const [{ firstName, lastName }, setUserName] = useState(() => getCurrentUserName());

  useFocusEffect(
    useCallback(() => {
      setUserName(getCurrentUserName());
    }, []),
  );

  const menuItems: MenuItem[] = [
    {
      key: "subscriptions",
      label: "Mes abonnements",
      icon: (color) => <CreditCard size={20} color={color} />,
      onPress: () => router.push("/profile/subscriptions"),
    },
    {
      key: "vehicles",
      label: "Mes véhicules",
      icon: (color) => <Car size={20} color={color} />,
      onPress: () => router.push("/profile/vehicles"),
    },
    {
      key: "invite",
      label: "Inviter un proche",
      icon: (color) => <Share2 size={20} color={color} />,
      onPress: () => router.push("/profile/invite"),
    },
    {
      key: "archived",
      label: "Tickets archivés",
      icon: (color) => <Ticket size={20} color={color} />,
      onPress: () => router.push("/profile/archived"),
    },
    {
      key: "language",
      label: "Langue : Français",
      icon: (color) => <Globe size={20} color={color} />,
      onPress: () => showToast('Écran "Langue" à venir'),
    },
    {
      key: "help",
      label: "Aide et contact",
      icon: (color) => <HelpCircle size={20} color={color} />,
      onPress: () => showToast('Écran "Aide et contact" à venir'),
    },
  ];

  return (
    <>
      <AppScreenLayout active="profile" onPlaceholder={showToast}>
        <View className="gap-4">
          <View className="flex-row items-center gap-3">
            <View className="h-14 w-14 shrink-0 items-center justify-center rounded-full bg-action">
              <Text className="text-base font-bold text-white">{initialsOf(firstName, lastName)}</Text>
            </View>
            <View className="min-w-0 flex-1">
              <Text className="text-[18px] font-bold text-secondary">
                {firstName} {lastName}
              </Text>
              <Text className="text-[13px] text-text-muted">{CURRENT_USER_PHONE_DISPLAY}</Text>
            </View>
          </View>

          <View className="gap-3 rounded-2xl bg-[#0f1f3d] p-4">
            <Text className="text-[11px] font-semibold text-[#bfdbfe]">ABONNEMENT ACTIF</Text>
            <Text className="text-xl font-bold text-white">
              {ACTIVE_PLAN.name} · {ACTIVE_PLAN.washes} lavages/mois
            </Text>
            <Text className="text-[13px] text-[#dcebff]">
              {ACTIVE_PLAN.used} / {ACTIVE_PLAN.washes} lavages utilisés
            </Text>
            <View className="h-2 w-full overflow-hidden rounded-[4px] bg-action">
              <View
                className="h-full bg-white"
                style={{ width: `${(ACTIVE_PLAN.used / ACTIVE_PLAN.washes) * 100}%` }}
              />
            </View>
            <Text className="text-[12px] text-[#dcebff]">
              Renouvellement le {ACTIVE_PLAN.renewal} · {formatFcfa(ACTIVE_PLAN.price)}
            </Text>
          </View>

          <View className="overflow-hidden rounded-2xl border border-border-light bg-white px-4">
            {menuItems.map((item, index) => (
              <Pressable
                key={item.key}
                onPress={item.onPress}
                className={`w-full flex-row items-center gap-3 py-3.5 ${
                  index > 0 ? "border-t border-border-light" : ""
                }`}
              >
                <View className="h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#dbeafe]">
                  {item.icon("#2563eb")}
                </View>
                <Text className="flex-1 text-[15px] font-medium text-secondary">{item.label}</Text>
                <ChevronRight size={18} color="#94a3b8" />
              </Pressable>
            ))}
          </View>

          <Pressable
            onPress={() => router.replace("/login")}
            className="w-full flex-row items-center justify-center gap-2 rounded-2xl border border-red-200 bg-white py-3.5 active:opacity-80"
          >
            <LogOut size={18} color="#dc2626" />
            <Text className="text-[15px] font-semibold text-red-600">Se déconnecter</Text>
          </Pressable>
        </View>
      </AppScreenLayout>

      <Toast message={message} />
    </>
  );
}
