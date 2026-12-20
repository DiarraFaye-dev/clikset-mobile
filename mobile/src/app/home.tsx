import { useCallback, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { Image } from "expo-image";
import { router, useFocusEffect, useLocalSearchParams } from "expo-router";
import { ChevronRight, CircleCheck, Calendar as IconCalendar, Play } from "lucide-react-native";
import { AppScreenLayout } from "../components/AppScreenLayout";
import { Toast } from "../components/Toast";
import { bookingActivityLabel, bookingToTicketParams, getBookings, type Booking } from "../constants/bookings";
import { getCurrentUserName } from "../constants/currentUser";
import { useToast } from "../hooks/useToast";

const homeHero = require("../../assets/images/home-hero.png") as number;

const DEFAULT_CITY = "Pikine, Dakar";

function initialsOf(firstName: string, lastName: string) {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
}

const CHECKLIST = [
  { title: "Compte créé", subtitle: "Votre numéro est vérifié", done: true },
  { title: "Ajouter votre véhicule", subtitle: "Voiture ou moto · 1 minute", done: false },
  { title: "Réserver votre premier lavage", subtitle: "Choisissez une station proche", done: false },
];

const RECENT_ACTIVITY = [
  {
    title: "Lavage complet",
    subtitle: "Station Pikine Centre · 14 nov.",
    price: "5 000 F",
    ticket: {
      stationName: "Pikine Centre",
      services: "Lavage complet",
      dateTime: "Sam. 14 nov. · 09:30",
      total: "5000",
      vehicle: "Audi Q8 · DK 3302 JK",
      reference: "SL-1114-0617",
      backupCode: "3190",
    },
  },
  {
    title: "Lavage moto",
    subtitle: "Station Thiaroye Route · 7 nov.",
    price: "1 500 F",
    ticket: {
      stationName: "Thiaroye Route",
      services: "Lavage moto",
      dateTime: "Sam. 7 nov. · 16:00",
      total: "1500",
      vehicle: "Honda PCX · DK 4410 AB",
      reference: "OM-70214",
      backupCode: "6042",
    },
  },
  {
    title: "Lavage extérieur",
    subtitle: "Station Rufisque Marché · 31 oct.",
    price: "3 000 F",
    ticket: {
      stationName: "Rufisque Marché",
      services: "Lavage extérieur",
      dateTime: "Sam. 31 oct. · 11:00",
      total: "3000",
      vehicle: "Audi Q8 · DK 3302 JK",
      reference: "ESP-91837",
      backupCode: "2715",
    },
  },
];

export default function HomeScreen() {
  const { accountType } = useLocalSearchParams<{ accountType?: string }>();
  const { message, showToast } = useToast();
  const [{ firstName, lastName }, setUserName] = useState(() => getCurrentUserName());
  const [bookings, setBookings] = useState(() => getBookings());

  useFocusEffect(
    useCallback(() => {
      setUserName(getCurrentUserName());
      setBookings(getBookings());
    }, []),
  );

  const isReturning = accountType === "returning";
  const hasBookings = bookings.length > 0;
  const showActivity = isReturning || hasBookings;
  const activityItems = hasBookings
    ? bookings.map((booking: Booking) => ({ ...bookingActivityLabel(booking), ticket: bookingToTicketParams(booking) }))
    : RECENT_ACTIVITY;

  return (
    <>
      <AppScreenLayout active="home" onPlaceholder={showToast}>
        <View className="gap-4">
          <View className="flex-row items-center gap-3">
            <View className="min-w-0 flex-1">
              <Text className="text-[22px] font-bold text-secondary">
                {showActivity ? "Bonjour" : "Bienvenue"}, {firstName}
              </Text>
              <Text className="text-[13px] text-text-muted">{DEFAULT_CITY}</Text>
            </View>
            <View className="h-12 w-12 shrink-0 items-center justify-center rounded-full bg-action">
              <Text className="text-[14px] font-bold text-white">{initialsOf(firstName, lastName)}</Text>
            </View>
          </View>

          <View className="overflow-hidden rounded-[20px]">
            <Image source={homeHero} style={{ position: "absolute", width: "100%", height: "100%" }} contentFit="cover" />
            <View className="absolute inset-0 bg-[#1a2843bd]" />

            <View className="gap-2.5 p-5">
              {showActivity ? (
                <>
                  <Text className="text-[11px] font-semibold text-[#bfdbfe]">MON ABONNEMENT</Text>
                  <Text className="text-2xl font-bold text-white">Pass Auto</Text>
                  <Text className="text-[13px] text-[#dcebff]">2 lavages restants ce mois-ci</Text>
                  <View className="h-2 w-full overflow-hidden rounded-[4px] bg-action">
                    <View className="h-full w-[48%] bg-white" />
                  </View>

                  <Pressable
                    onPress={() => router.push("/stations")}
                    className="mt-0.5 flex-row items-center justify-center gap-2.5 rounded-[14px] bg-action px-5 py-[17px] active:opacity-80"
                    style={{ shadowColor: "#000", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 12, elevation: 4 }}
                  >
                    <IconCalendar size={22} color="white" />
                    <Text className="text-[17px] font-bold text-white">Réserver un lavage</Text>
                  </Pressable>
                </>
              ) : (
                <>
                  <Text className="text-[11px] font-semibold text-[#bfdbfe]">VOTRE PREMIER LAVAGE</Text>
                  <Text className="text-2xl font-bold text-white">Bienvenue sur ClikSet</Text>
                  <Text className="text-[13px] text-[#dcebff]">Réservez en 3 étapes : station, service, créneau</Text>

                  <Pressable
                    onPress={() => router.push("/stations")}
                    className="mt-0.5 flex-row items-center justify-center gap-2.5 rounded-[14px] bg-action px-5 py-[17px] active:opacity-80"
                    style={{ shadowColor: "#000", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 12, elevation: 4 }}
                  >
                    <IconCalendar size={22} color="white" />
                    <Text className="text-[17px] font-bold text-white">Réserver mon premier lavage</Text>
                  </Pressable>
                </>
              )}
            </View>
          </View>

          <Pressable
            onPress={() => showToast("Lecture du guide audio (simulation) à venir")}
            className="w-full flex-row items-center gap-3 rounded-2xl border border-border-light bg-white px-4 py-3.5"
          >
            <View className="h-11 w-11 shrink-0 items-center justify-center rounded-full bg-action">
              <Play size={18} color="white" fill="white" />
            </View>
            <View className="min-w-0 flex-1">
              <Text className="text-[15px] font-semibold text-secondary">Comment réserver ?</Text>
              <Text className="mt-0.5 text-xs text-text-muted">Écoute le guide en wolof · 14 s</Text>
              <View className="mt-2 h-1.5 w-full rounded-[3px] bg-[#dbeafe]">
                <View className="h-full w-[8%] rounded-[3px] bg-action" />
              </View>
            </View>
            <View className="shrink-0 rounded-full bg-[#dbeafe] px-2 py-1">
              <Text className="text-[10px] text-action">WOLOF</Text>
            </View>
          </Pressable>

          {showActivity ? (
            <>
              <Text className="text-[15px] font-semibold text-secondary">Activité récente</Text>
              <View className="overflow-hidden rounded-2xl border border-border-light bg-white px-4">
                {activityItems.map((item, index) => (
                  <Pressable
                    key={`${item.title}-${index}`}
                    onPress={() => router.push({ pathname: "/ticket", params: item.ticket })}
                    className={`w-full flex-row items-center justify-between gap-2 py-3 active:opacity-70 ${
                      index > 0 ? "border-t border-border-light" : ""
                    }`}
                  >
                    <View className="min-w-0">
                      <Text className="text-[15px] font-medium text-secondary">{item.title}</Text>
                      <Text className="mt-0.5 text-xs text-text-muted">{item.subtitle}</Text>
                    </View>
                    <Text className="shrink-0 text-[15px] font-semibold text-action">{item.price}</Text>
                  </Pressable>
                ))}
              </View>
            </>
          ) : (
            <>
              <Text className="text-[15px] font-semibold text-secondary">Pour bien démarrer</Text>
              <View className="overflow-hidden rounded-2xl border border-border-light bg-white px-4">
                {CHECKLIST.map((item, index) => (
                  <Pressable
                    key={item.title}
                    disabled={item.done}
                    onPress={() => {
                      if (item.title === "Réserver votre premier lavage") return router.push("/stations");
                      if (item.title === "Ajouter votre véhicule") return router.push("/profile/vehicles/add");
                      return showToast(`Écran "${item.title}" à venir`);
                    }}
                    className={`w-full flex-row items-center justify-between gap-2 py-3 ${
                      index > 0 ? "border-t border-border-light" : ""
                    }`}
                  >
                    <View className="min-w-0">
                      <Text className="text-[15px] font-medium text-secondary">{item.title}</Text>
                      <Text className="mt-0.5 text-xs text-text-muted">{item.subtitle}</Text>
                    </View>
                    {item.done ? (
                      <View className="shrink-0 flex-row items-center gap-1">
                        <CircleCheck size={18} color="#16a34a" fill="#16a34a" />
                        <Text className="text-sm font-bold text-green-600">Fait</Text>
                      </View>
                    ) : (
                      <View className="shrink-0 flex-row items-center gap-1">
                        <Text className="text-sm font-bold text-action">À faire</Text>
                        <ChevronRight size={16} color="#2563eb" />
                      </View>
                    )}
                  </Pressable>
                ))}
              </View>
            </>
          )}
        </View>
      </AppScreenLayout>

      <Toast message={message} />
    </>
  );
}
