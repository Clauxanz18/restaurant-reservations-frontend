import { Component, Input, Output, EventEmitter, OnChanges } from '@angular/core';
import { Reservation, ReservationStatus } from '../../../core/models/reservation.model';

interface TimeSlot {
  hour: number;
  label: string;
}

interface PositionedReservation {
  reservation: Reservation;
  top: number;
  height: number;
  bgColor: string;
  textColor: string;
}

@Component({
  selector: 'app-calendar-view',
  standalone: false,
  templateUrl: './calendar-view.component.html',
  styleUrls: ['./calendar-view.component.scss']
})
export class CalendarViewComponent implements OnChanges {
  @Input() reservations: Reservation[] = [];
  @Input() openingTime = '09:00';
  @Input() closingTime = '22:00';
  @Output() reservationClick = new EventEmitter<Reservation>();

  timeSlots: TimeSlot[] = [];
  positionedReservations: PositionedReservation[] = [];

  private hourHeight = 80; // pixels per hour

  private statusColors: Record<ReservationStatus, { bg: string; text: string }> = {
    PENDING: { bg: '#fff3e0', text: '#e65100' },
    CONFIRMED: { bg: '#e3f2fd', text: '#1565c0' },
    SEATED: { bg: '#e8f5e9', text: '#2e7d32' },
    COMPLETED: { bg: '#f5f5f5', text: '#616161' },
    CANCELLED: { bg: '#ffebee', text: '#c62828' },
    NO_SHOW: { bg: '#fbe9e7', text: '#bf360c' }
  };

  ngOnChanges(): void {
    this.generateTimeSlots();
    this.positionReservations();
  }

  private generateTimeSlots(): void {
    const startHour = this.parseHour(this.openingTime);
    const endHour = this.parseHour(this.closingTime);
    this.timeSlots = [];

    for (let h = startHour; h <= endHour; h++) {
      this.timeSlots.push({
        hour: h,
        label: this.formatHour(h)
      });
    }
  }

  private positionReservations(): void {
    const startHour = this.parseHour(this.openingTime);

    this.positionedReservations = this.reservations
      .filter(r => r.status !== 'CANCELLED')
      .map(r => {
        const resHour = this.parseTimeToDecimal(r.reservationTime);
        const endHour = this.parseTimeToDecimal(r.endTime);
        const duration = endHour - resHour;

        const colors = this.statusColors[r.status] || { bg: '#f5f5f5', text: '#616161' };

        return {
          reservation: r,
          top: (resHour - startHour) * this.hourHeight,
          height: Math.max(duration * this.hourHeight, 30),
          bgColor: colors.bg,
          textColor: colors.text
        };
      });
  }

  onBlockClick(res: Reservation): void {
    this.reservationClick.emit(res);
  }

  get containerHeight(): number {
    return this.timeSlots.length * this.hourHeight;
  }

  private parseHour(time: string): number {
    return parseInt(time.split(':')[0], 10);
  }

  private parseTimeToDecimal(time: string): number {
    const parts = time.split(':');
    return parseInt(parts[0], 10) + parseInt(parts[1], 10) / 60;
  }

  private formatHour(h: number): string {
    const suffix = h >= 12 ? 'PM' : 'AM';
    const hour12 = h % 12 || 12;
    return `${hour12}:00 ${suffix}`;
  }
}
