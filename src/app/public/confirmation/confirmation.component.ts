import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ReservationService } from '../../core/services/reservation.service';
import { Reservation } from '../../core/models/reservation.model';
import { ConfirmDialogComponent } from '../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-confirmation',
  standalone: false,
  templateUrl: './confirmation.component.html',
  styleUrls: ['./confirmation.component.scss']
})
export class ConfirmationComponent implements OnInit {
  reservation: Reservation | null = null;
  loading = false;
  lookupCode = '';
  notFound = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
    private reservationService: ReservationService
  ) {}

  ngOnInit(): void {
    const code = this.route.snapshot.paramMap.get('code');
    if (code) {
      this.lookupReservation(code);
    }
  }

  lookupReservation(code: string): void {
    this.loading = true;
    this.notFound = false;
    this.reservationService.getByCode(code).subscribe({
      next: (res) => {
        this.reservation = res;
        this.loading = false;
      },
      error: () => {
        this.notFound = true;
        this.loading = false;
      }
    });
  }

  searchReservation(): void {
    if (this.lookupCode.trim()) {
      this.router.navigate(['/reservation', this.lookupCode.trim()]);
      this.lookupReservation(this.lookupCode.trim());
    }
  }

  cancelReservation(): void {
    if (!this.reservation) return;

    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Cancel Reservation',
        message: 'Are you sure you want to cancel your reservation? This cannot be undone.',
        confirmText: 'Yes, Cancel',
        cancelText: 'Keep Reservation'
      }
    });

    dialogRef.afterClosed().subscribe(confirmed => {
      if (confirmed && this.reservation) {
        this.reservationService.cancel(this.reservation.confirmationCode).subscribe({
          next: () => {
            this.snackBar.open('Reservation cancelled successfully.', 'Close', { duration: 5000 });
            this.reservation!.status = 'CANCELLED';
          },
          error: () => {}
        });
      }
    });
  }
}
