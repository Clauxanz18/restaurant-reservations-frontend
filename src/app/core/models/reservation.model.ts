export type ReservationStatus = 'PENDING' | 'CONFIRMED' | 'SEATED' | 'COMPLETED' | 'CANCELLED' | 'NO_SHOW';

export interface Reservation {
  id: number;
  restaurantId: number;
  tableId: number;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  partySize: number;
  reservationDate: string;
  reservationTime: string;
  endTime: string;
  status: ReservationStatus;
  specialRequests: string;
  confirmationCode: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateReservationRequest {
  restaurantId: number;
  tableId: number;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  partySize: number;
  reservationDate: string;
  reservationTime: string;
  specialRequests?: string;
}

export interface AvailableSlot {
  tableId: number;
  tableNumber: string;
  sectionName: string;
  capacity: number;
  time: string;
}
