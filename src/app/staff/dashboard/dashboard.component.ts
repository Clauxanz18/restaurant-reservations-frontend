import { Component, OnInit } from '@angular/core';
import { ReservationService } from '../../core/services/reservation.service';
import { RestaurantService } from '../../core/services/restaurant.service';
import { Reservation } from '../../core/models/reservation.model';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  viewMode: 'calendar' | 'list' = 'calendar';
  selectedDate: Date = new Date();
  reservations: Reservation[] = [];
  openingTime = '09:00';
  closingTime = '22:00';
  loading = false;

  constructor(
    private reservationService: ReservationService,
    private restaurantService: RestaurantService
  ) {}

  ngOnInit(): void {
    this.restaurantService.get().subscribe(r => {
      this.openingTime = r.openingTime;
      this.closingTime = r.closingTime;
    });
    this.loadReservations();
  }

  onDateChange(date: Date): void {
    this.selectedDate = date;
    this.loadReservations();
  }

  loadReservations(): void {
    this.loading = true;
    const dateStr = this.formatDate(this.selectedDate);
    this.reservationService.getByRestaurant(dateStr, undefined, 0, 200).subscribe({
      next: (response) => {
        this.reservations = response.content;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  today(): Date {
    return new Date();
  }

  onReservationClick(reservation: Reservation): void {
    // Will be implemented in a future task
  }

  private formatDate(date: Date): string {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }
}
