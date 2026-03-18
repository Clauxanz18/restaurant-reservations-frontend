import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Reservation } from '../../../core/models/reservation.model';
import { ReservationService } from '../../../core/services/reservation.service';
import { environment } from '../../../../environments/environment';

export interface ReservationDialogData {
  mode: 'create' | 'edit';
  reservation?: Reservation;
}

@Component({
  selector: 'app-reservation-dialog',
  standalone: false,
  templateUrl: './reservation-dialog.component.html',
  styleUrls: ['./reservation-dialog.component.scss']
})
export class ReservationDialogComponent implements OnInit {
  form!: FormGroup;
  saving = false;
  partySizes = Array.from({ length: 12 }, (_, i) => i + 1);

  get isEdit(): boolean {
    return this.data.mode === 'edit';
  }

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<ReservationDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ReservationDialogData,
    private reservationService: ReservationService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.buildForm();
  }

  private buildForm(): void {
    const r = this.data.reservation;
    this.form = this.fb.group({
      reservationDate: [r ? new Date(r.reservationDate + 'T00:00:00') : null, Validators.required],
      startTime: [r?.startTime || '', [Validators.required, Validators.pattern(/^\d{2}:\d{2}$/)]],
      partySize: [r?.partySize || null, Validators.required],
      guestName: [r?.guestName || '', Validators.required],
      guestPhone: [r?.guestPhone || '', Validators.required],
      guestEmail: [r?.guestEmail || '', [Validators.required, Validators.email]],
      notes: [r?.notes || '']
    });
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving = true;
    const val = this.form.value;
    const dateObj: Date = val.reservationDate;
    const dateStr = `${dateObj.getFullYear()}-${String(dateObj.getMonth() + 1).padStart(2, '0')}-${String(dateObj.getDate()).padStart(2, '0')}`;

    if (this.isEdit) {
      const payload = {
        ...val,
        reservationDate: dateStr,
        restaurantId: environment.restaurantId
      };
      this.reservationService.update(this.data.reservation!.id, payload).subscribe({
        next: (result) => {
          this.snackBar.open('Reservation updated', 'OK', { duration: 3000 });
          this.dialogRef.close(result);
        },
        error: () => {
          this.snackBar.open('Failed to update reservation', 'OK', { duration: 3000 });
          this.saving = false;
        }
      });
    } else {
      const payload = {
        restaurantId: environment.restaurantId,
        guestName: val.guestName,
        guestPhone: val.guestPhone,
        guestEmail: val.guestEmail,
        partySize: val.partySize,
        reservationDate: dateStr,
        startTime: val.startTime,
        notes: val.notes
      };
      this.reservationService.staffCreate(payload).subscribe({
        next: (result) => {
          this.snackBar.open('Reservation created', 'OK', { duration: 3000 });
          this.dialogRef.close(result);
        },
        error: () => {
          this.snackBar.open('Failed to create reservation', 'OK', { duration: 3000 });
          this.saving = false;
        }
      });
    }
  }

  cancel(): void {
    this.dialogRef.close();
  }
}
