import { Pressable, Text, View } from "react-native";
import { router } from "expo-router";
import Svg, { Path, Rect } from "react-native-svg";
import { CreditCard } from "lucide-react-native";

type NavTab = "home" | "bookings" | "subscription" | "profile";

type BottomNavProps = {
  active: NavTab;
  onPlaceholder: (label: string) => void;
};

function HomeActiveIcon() {
  return (
    <Svg width={68} height={34} viewBox="0 0 68 34" fill="none">
      <Rect width={68} height={34} rx={17} fill="#DBEAFE" />
      <Path
        d="M25.0028 18.0012H26.0028V25.0012C26.0028 26.1012 26.9028 27.0012 28.0028 27.0012H40.0028C41.1028 27.0012 42.0028 26.1012 42.0028 25.0012V18.0012H43.0028C43.4028 18.0012 43.7728 17.7612 43.9228 17.3812C44.0828 17.0112 43.9928 16.5812 43.7028 16.2912L34.7128 7.29122C34.6203 7.19852 34.5104 7.12497 34.3894 7.07479C34.2684 7.02461 34.1387 6.99878 34.0078 6.99878C33.8768 6.99878 33.7471 7.02461 33.6262 7.07479C33.5052 7.12497 33.3953 7.19852 33.3028 7.29122L24.2928 16.2912C24.0028 16.5812 23.9228 17.0112 24.0728 17.3812C24.2228 17.7512 24.5928 18.0012 24.9928 18.0012H25.0028Z"
        fill="#2563EB"
      />
    </Svg>
  );
}

function HomeInactiveIcon() {
  return (
    <Svg width={22} height={20} viewBox="0 0 22 20" fill="none">
      <Path d="M1.00002 9.47059L11 1L21 9.47059" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" stroke="#2563EB" />
      <Path d="M3.22219 8.41176V19H18.7777V8.41176" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" stroke="#2563EB" />
    </Svg>
  );
}

function ReservationInactiveIcon() {
  return (
    <Svg width={22} height={21} viewBox="0 0 22 21" fill="none">
      <Path
        d="M3.22222 3.11111H18.7778C20.0051 3.11111 21 4.05629 21 5.22222V17.8889C21 19.0548 20.0051 20 18.7778 20H3.22222C1.99492 20 1 19.0548 1 17.8889V5.22222C1 4.05629 1.99492 3.11111 3.22222 3.11111Z"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#2563EB"
      />
      <Path d="M1 8.38889H21M6.55556 1V5.22222M15.4444 1V5.22222" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" stroke="#2563EB" />
    </Svg>
  );
}

function ReservationActiveIcon() {
  return (
    <Svg width={20} height={22} viewBox="0 0 20 22" fill="none">
      <Path
        d="M20 12.5714H15.7143C14.5776 12.5714 13.4876 13.0681 12.6838 13.9522C11.8801 14.8363 11.4286 16.0354 11.4286 17.2857V22H2.85714C2.09938 22 1.37266 21.6689 0.836838 21.0795C0.30102 20.4901 0 19.6907 0 18.8571V9.42857H20V12.5714Z"
        fill="#2563EB"
      />
      <Path
        d="M12.8571 22V17.2857C12.8571 16.4522 13.1582 15.6528 13.694 15.0634C14.2298 14.474 14.9565 14.1429 15.7143 14.1429H20L12.8571 22ZM15.7143 0C16.0932 0 16.4565 0.165561 16.7244 0.460261C16.9923 0.754961 17.1429 1.15466 17.1429 1.57143V3.14286C17.9006 3.14286 18.6273 3.47398 19.1632 4.06338C19.699 4.65278 20 5.45218 20 6.28571V7.85714H0V6.28571C0 5.45218 0.30102 4.65278 0.836838 4.06338C1.37266 3.47398 2.09938 3.14286 2.85714 3.14286V1.57143C2.85714 1.15466 3.00765 0.754961 3.27556 0.460261C3.54347 0.165561 3.90683 0 4.28571 0C4.6646 0 5.02796 0.165561 5.29587 0.460261C5.56378 0.754961 5.71429 1.15466 5.71429 1.57143V3.14286H14.2857V1.57143C14.2857 1.15466 14.4362 0.754961 14.7041 0.460261C14.972 0.165561 15.3354 0 15.7143 0Z"
        fill="#2563EB"
      />
    </Svg>
  );
}

function ProfileInactiveIcon() {
  return (
    <Svg width={20} height={20} viewBox="0 0 22 22" fill="none">
      <Path
        d="M16 5.70588C16 8.30487 13.7614 10.4118 11 10.4118C8.23858 10.4118 6 8.30487 6 5.70588C6 3.1069 8.23858 1 11 1C13.7614 1 16 3.1069 16 5.70588Z"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#2563EB"
      />
      <Path
        d="M1 21C1 16.2941 6 13.9412 11 13.9412C16 13.9412 21 16.2941 21 21"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#2563EB"
      />
    </Svg>
  );
}

function ProfileActiveIcon() {
  return (
    <Svg width={20} height={20} viewBox="0 0 22 22" fill="none">
      <Path
        d="M11 11C13.7614 11 16 8.76142 16 6C16 3.23858 13.7614 1 11 1C8.23858 1 6 3.23858 6 6C6 8.76142 8.23858 11 11 11Z"
        fill="#2563EB"
      />
      <Path
        d="M11 13C6 13 1 15.2941 1 20C1 20.5523 1.44772 21 2 21H20C20.5523 21 21 20.5523 21 20C21 15.2941 16 13 11 13Z"
        fill="#2563EB"
      />
    </Svg>
  );
}

const TABS: { id: NavTab; label: string; tabWidth: number }[] = [
  { id: "home", label: "Accueil", tabWidth: 72 },
  { id: "bookings", label: "Réservation", tabWidth: 76 },
  { id: "subscription", label: "Abonnement", tabWidth: 78 },
  { id: "profile", label: "Profil", tabWidth: 76 },
];

const ROUTES: Partial<Record<NavTab, "/home" | "/stations" | "/subscription" | "/profile">> = {
  home: "/home",
  bookings: "/stations",
  subscription: "/subscription",
  profile: "/profile",
};

function TabIcon({ id, isActive }: { id: NavTab; isActive: boolean }) {
  if (id === "home") return isActive ? <HomeActiveIcon /> : <HomeInactiveIcon />;
  if (id === "bookings") return isActive ? <ReservationActiveIcon /> : <ReservationInactiveIcon />;
  if (id === "subscription") return <CreditCard size={22} color="#2563eb" fill="none" />;
  return isActive ? <ProfileActiveIcon /> : <ProfileInactiveIcon />;
}

export function BottomNav({ active, onPlaceholder }: BottomNavProps) {
  return (
    <View
      className="flex-row items-center justify-center gap-1 overflow-hidden rounded-[31px] border border-[#dbeafe] bg-white"
      style={{ paddingHorizontal: 24, height: 62 }}
    >
      {TABS.map(({ id, label, tabWidth }) => {
        const isActive = id === active;
        const route = ROUTES[id];
        const needsOwnPill = id !== "home";
        return (
          <Pressable
            key={id}
            onPress={() => {
              if (isActive) return;
              if (route) router.push(route);
              else onPlaceholder(`Écran "${label}" à venir`);
            }}
            className="items-center justify-center gap-1"
            style={{ width: tabWidth, height: 52 }}
          >
            <View
              className={`items-center justify-center rounded-full ${needsOwnPill && isActive ? "bg-[#dbeafe]" : ""}`}
              style={{ width: 68, height: 34 }}
            >
              <TabIcon id={id} isActive={isActive} />
            </View>
            <Text className="text-[10px] font-semibold text-action">{label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
