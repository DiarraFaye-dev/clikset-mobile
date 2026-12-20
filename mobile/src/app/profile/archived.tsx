import { useCallback, useState } from "react";
import { Modal, Pressable, ScrollView, Text, View } from "react-native";
import { router, useFocusEffect } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft } from "lucide-react-native";
import {
  deleteArchivedTicket,
  getArchivedTickets,
  type ArchivedTicket,
} from "../../constants/archivedTickets";
import { formatFcfa } from "../../constants/stations";

const DEMO_TICKET: ArchivedTicket = {
  id: "demo-archived-1",
  stationName: "Pikine Centre",
  services: "Lavage complet",
  dateTime: "Sam. 14 nov. · 09:30",
  total: 5000,
  vehicle: "Audi Q8 · DK 3302 JK",
  reference: "SL-1114-0617",
  backupCode: "3190",
};

export default function ArchivedTicketsScreen() {
  const insets = useSafeAreaInsets();
  const [tickets, setTickets] = useState<ArchivedTicket[]>(() => getArchivedTickets());
  const [demoDismissed, setDemoDismissed] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [justDeleted, setJustDeleted] = useState(false);

  useFocusEffect(
    useCallback(() => {
      setTickets(getArchivedTickets());
    }, []),
  );

  const hasRealTickets = tickets.length > 0;
  const displayedTickets = hasRealTickets ? tickets : demoDismissed ? [] : [DEMO_TICKET];

  const confirmDelete = () => {
    if (!pendingDeleteId) return;
    if (pendingDeleteId === DEMO_TICKET.id) {
      setDemoDismissed(true);
    } else {
      deleteArchivedTicket(pendingDeleteId);
      setTickets(getArchivedTickets());
    }
    setPendingDeleteId(null);
    setJustDeleted(true);
    setTimeout(() => setJustDeleted(false), 2400);
  };

  return (
    <>
      <View className="flex-1 bg-bg-light">
        <View
          className="flex-row items-center gap-3"
          style={{ paddingTop: 8 + insets.top, paddingHorizontal: 20, paddingBottom: 8 }}
        >
          <Pressable
            onPress={() => router.push("/profile")}
            className="h-10 w-10 items-center justify-center rounded-full border border-border-light bg-white active:opacity-80"
          >
            <ChevronLeft size={22} color="#0f1f3d" />
          </Pressable>
          <Text className="flex-1 text-[20px] font-bold text-secondary">Tickets archivés</Text>
        </View>

        <ScrollView
          className="flex-1"
          contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 2, paddingBottom: 16, gap: 10 }}
        >
          {justDeleted ? (
            <View className="rounded-2xl bg-[#dcfce7] px-3.5 py-2.5">
              <Text className="text-[13px] font-semibold text-[#16a34a]">✓ Ticket supprimé</Text>
            </View>
          ) : null}

          <Text className="text-sm text-text-muted">
            {displayedTickets.length} ticket{displayedTickets.length > 1 ? "s" : ""} archivé
            {displayedTickets.length > 1 ? "s" : ""}
          </Text>

          {displayedTickets.length === 0 ? (
            <View className="items-center gap-1.5 pt-16">
              <Text className="text-[17px] font-bold text-secondary">Aucun ticket archivé</Text>
              <Text className="max-w-[280px] text-center text-[13px] text-text-muted">
                Les tickets que vous archivez depuis « Mes réservations » apparaissent ici.
              </Text>
            </View>
          ) : (
            displayedTickets.map((ticket) => (
              <View key={ticket.id} className="gap-2">
                <Pressable
                  onPress={() =>
                    router.push({
                      pathname: "/ticket",
                      params: {
                        stationName: ticket.stationName,
                        services: ticket.services,
                        dateTime: ticket.dateTime,
                        total: String(ticket.total),
                        vehicle: ticket.vehicle,
                        reference: ticket.reference,
                        backupCode: ticket.backupCode,
                      },
                    })
                  }
                  className="flex-row items-center gap-2.5 rounded-2xl border border-border-light bg-white p-3.5"
                >
                  <View className="min-w-0 flex-1 gap-0.5">
                    <Text className="text-sm font-semibold text-secondary">{ticket.services}</Text>
                    <Text className="text-xs text-text-muted">
                      {ticket.stationName} · {ticket.dateTime}
                    </Text>
                  </View>
                  <View className="items-end gap-1.5">
                    <Text className="text-sm font-bold text-action">{formatFcfa(ticket.total)}</Text>
                    <View className="rounded-[10px] bg-[#e1e8f5] px-2 py-0.5">
                      <Text className="text-[11px] font-medium text-text-muted">Archivé</Text>
                    </View>
                  </View>
                </Pressable>

                <Pressable onPress={() => setPendingDeleteId(ticket.id)} className="items-end active:opacity-70">
                  <Text className="text-[13px] font-semibold" style={{ color: "#d9442b" }}>
                    Supprimer
                  </Text>
                </Pressable>
              </View>
            ))
          )}
        </ScrollView>
      </View>

      <Modal visible={pendingDeleteId !== null} transparent animationType="fade" onRequestClose={() => setPendingDeleteId(null)}>
        <Pressable
          onPress={() => setPendingDeleteId(null)}
          style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "#0f1f3d8c" }}
        />
        <View style={{ position: "absolute", left: 0, right: 0, bottom: 0 }}>
          <View
            className="gap-3 bg-white px-5 pt-6"
            style={{ borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingBottom: 28 + insets.bottom }}
          >
            <Text className="text-xl font-bold text-secondary">Supprimer ce ticket ?</Text>
            <Text className="text-[13px] text-text-muted">
              Le QR code et le code de secours de ce lavage seront effacés de votre téléphone. Cette action est
              irréversible.
            </Text>
            <Pressable
              onPress={confirmDelete}
              className="items-center rounded-xl py-4 active:opacity-80"
              style={{ backgroundColor: "#d9442b" }}
            >
              <Text className="text-[15px] font-semibold text-white">Supprimer définitivement</Text>
            </Pressable>
            <Pressable
              onPress={() => setPendingDeleteId(null)}
              className="items-center rounded-xl border border-border-light bg-white py-4 active:opacity-80"
            >
              <Text className="text-[15px] font-semibold text-action">Annuler</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </>
  );
}
