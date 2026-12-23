import { formatFcfa } from "./stations";

export type BookingStatus = "confirmed" | "completed";

export type Booking = {
  id: string;
  stationId: string;
  stationName: string;
  services: string;
  dateTime: string;
  total: number;
  vehicle: string;
  reference: string;
  backupCode: string;
  status: BookingStatus;
};

export const BOOKINGS: Booking[] = [];

export function addBooking(booking: Omit<Booking, "id" | "status"> & { status?: BookingStatus }) {
  BOOKINGS.unshift({ id: `booking-${Date.now()}`, status: "confirmed", ...booking });
}

export function getBookings() {
  return [...BOOKINGS];
}

export function getBookingById(id: string | undefined) {
  return BOOKINGS.find((booking) => booking.id === id);
}

export function bookingActivityLabel(booking: Booking) {
  return {
    title: booking.services,
    subtitle: `${booking.stationName} · ${booking.dateTime.split(" · ")[0]}`,
    price: formatFcfa(booking.total),
  };
}

export function bookingToTicketParams(booking: Booking) {
  return {
    stationName: booking.stationName,
    services: booking.services,
    dateTime: booking.dateTime,
    total: String(booking.total),
    vehicle: booking.vehicle,
    reference: booking.reference,
    backupCode: booking.backupCode,
  };
}
