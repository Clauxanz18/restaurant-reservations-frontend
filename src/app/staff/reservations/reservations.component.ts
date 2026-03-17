import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Reservation, ReservationStatus } from '../../core/models/reservation.model';
import { ReservationService } from '../../core/services/reservation.service';
import { ReservationDialogComponent } from './reservation-dialog/reservation-dialog.component';

interface StatusTransition {
  label: string;
  newStatus: ReservationStatus;
  icon: string;
}

@Component({
  selector: 'app-reservations',
  standalone: false,
  templateUrl: './reservations.component.html',
  styleUrls: ['./reservations.component.scss']
})
export class ReservationsComponent implements OnInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  displayedColumns = ['guestName', 'guestEmail', 'guestPhone', 'partySize', 'reservationDate', 'reservationTime', 'status', 'actions'];
  reservations: Reservation[] = [];
  totalElements = 0;
  pageSize = 20;
  pageIndex = 0;
  loading = false;

  filterDate: Date | null = null;
  filterStatus = '';

  statusOptions = [
    { label: 'All Statuses', value: '' },
    { label: 'Pending', value: 'PENDING' },
    { label: 'Confirmed', value: 'CONFIRMED' },
    { label: 'Seated', value: 'SEATED' },
    { label: 'Completed', value: 'COMPLETED' },
    { label: 'Cancelled', value: 'CANCELLED' },
    { label: 'No Show', value: 'NO_SHOW' }
  ];

  private transitionMap: Record<string, StatusTransition[]> = {
    PENDING: [
      { label: 'Confirm', newStatus: 'CONFIRMED', icon: 'check_circle' },
      { label: 'Cancel', newStatus: 'CANCELLED', icon: 'cancel' }
    ],
    CONFIRMED: [
      { label: 'Seat', newStatus: 'SEATED', icon: 'event_seat' },
      { label: 'Cancel', newStatus: 'CANCELLED', icon: 'cancel' }
    ],
    SEATED: [
      { label: 'Complete', newStatus: 'COMPLETED', icon: 'done_all' },
      { label: 'No-Show', newStatus: 'NO_SHOW', icon: 'person_off' }
    ]
  };

  constructor(
    private reservationService: ReservationService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadReservations();
  }

  loadReservations(): void {
    this.loading = true;
    const dateStr = this.filterDate
      ? this.formatDate(this.filterDate)
      : undefined;
    const status = this.filterStatus || undefined;

    this.reservationService.getByRestaurant(dateStr, status, this.pageIndex, this.pageSize).subscribe({
      next: (page) => {
        this.reservations = page.content;
        this.totalElements = page.totalElements;
        this.loading = false;
      },
      error: () => {
        this.snackBar.open('Failed to load reservations', 'OK', { duration: 3000 });
        this.loading = false;
      }
    });
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadReservations();
  }

  onFilterChange(): void {
    this.pageIndex = 0;
    if (this.paginator) {
      this.paginator.firstPage();
    }
    this.loadReservations();
  }

  getTransitions(status: ReservationStatus): StatusTransition[] {
    return this.transitionMap[status] || [];
  }

  updateStatus(reservation: Reservation, newStatus: ReservationStatus): void {
    this.reservationService.updateStatus(reservation.id, newStatus).subscribe({
      next: () => {
        this.snackBar.open(`Reservation updated to ${newStatus.replace('_', ' ')}`, 'OK', { duration: 3000 });
        this.loadReservations();
      },
      error: () => {
        this.snackBar.open('Failed to update reservation status', 'OK', { duration: 3000 });
      }
    });
  }

  openCreateDialog(): void {
    const dialogRef = this.dialog.open(ReservationDialogComponent, {
      width: '500px',
      data: { mode: 'create' }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadReservations();
      }
    });
  }

  openEditDialog(reservation: Reservation): void {
    const dialogRef = this.dialog.open(ReservationDialogComponent, {
      width: '500px',
      data: { mode: 'edit', reservation }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadReservations();
      }
    });
  }

  private formatDate(date: Date): string {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }
}
