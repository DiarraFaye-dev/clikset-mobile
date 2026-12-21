export type ArchivedTicket = {
  id: string;
  stationName: string;
  services: string;
  dateTime: string;
  total: number;
  vehicle: string;
  reference: string;
  backupCode: string;
};

export const ARCHIVED_TICKETS: ArchivedTicket[] = [];

export function archiveTicket(ticket: Omit<ArchivedTicket, "id">) {
  const id = `archived-${Date.now()}`;
  ARCHIVED_TICKETS.unshift({ id, ...ticket });
  return id;
}

export function getArchivedTickets() {
  return [...ARCHIVED_TICKETS];
}

export function deleteArchivedTicket(id: string) {
  const index = ARCHIVED_TICKETS.findIndex((ticket) => ticket.id === id);
  if (index !== -1) ARCHIVED_TICKETS.splice(index, 1);
}
