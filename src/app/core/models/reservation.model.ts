export type ReservationStatus = 'PENDING' | 'CONFIRMED' | 'SEATED' | 'COMPLETED' | 'CANCELLED' | 'NO_SHOW';

export interface Reservation {
  id: number;
  restaurantId: number;
  restaurantName: string;
  tableNumber: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  partySize: number;
  reservationDate: string;
  startTime: string;
  endTime: string;
  status: ReservationStatus;
  notes: string;
  confirmationCode: string;
  createdOn: string;
}

export interface CreateReservationRequest {
  restaurantId: number;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  partySize: number;
  reservationDate: string;
  startTime: string;
  notes?: string;
}

export interface TimeSlot {
  startTime: string;
  endTime: string;
}

export interface AvailabilityResponse {
  restaurantId: number;
  date: string;
  partySize: number;
  availableSlots: TimeSlot[];
}
