import { Component, Input, Output, EventEmitter, OnChanges, ViewChild, AfterViewInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { Reservation, ReservationStatus } from '../../../core/models/reservation.model';
import { ReservationService } from '../../../core/services/reservation.service';
import { MatSnackBar } from '@angular/material/snack-bar';

interface StatusTransition {
  label: string;
  newStatus: ReservationStatus;
  icon: string;
}

@Component({
  selector: 'app-list-view',
  standalone: false,
  templateUrl: './list-view.component.html',
  styleUrls: ['./list-view.component.scss']
})
export class ListViewComponent implements OnChanges, AfterViewInit {
  @Input() reservations: Reservation[] = [];
  @Output() refreshRequested = new EventEmitter<void>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  displayedColumns = ['guestName', 'partySize', 'reservationTime', 'tableNumber', 'status', 'actions'];
  dataSource = new MatTableDataSource<Reservation>();
  selectedStatus = '';

  statusOptions: { label: string; value: string }[] = [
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
    private snackBar: MatSnackBar
  ) {}

  ngOnChanges(): void {
    this.applyFilter();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  onStatusFilterChange(): void {
    this.applyFilter();
  }

  getTransitions(status: ReservationStatus): StatusTransition[] {
    return this.transitionMap[status] || [];
  }

  updateStatus(reservation: Reservation, newStatus: ReservationStatus): void {
    this.reservationService.updateStatus(reservation.id, newStatus).subscribe({
      next: () => {
        this.snackBar.open(`Reservation updated to ${newStatus.replace('_', ' ')}`, 'OK', {
          duration: 3000
        });
        this.refreshRequested.emit();
      },
      error: () => {
        this.snackBar.open('Failed to update reservation status', 'OK', {
          duration: 3000
        });
      }
    });
  }

  private applyFilter(): void {
    if (this.selectedStatus) {
      this.dataSource.data = this.reservations.filter(r => r.status === this.selectedStatus);
    } else {
      this.dataSource.data = this.reservations;
    }
  }
}
