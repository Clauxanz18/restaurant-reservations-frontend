import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AvailabilityService } from '../../core/services/availability.service';
import { ReservationService } from '../../core/services/reservation.service';
import { TimeSlot } from '../../core/models/reservation.model';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-reservation',
  standalone: false,
  templateUrl: './reservation.component.html',
  styleUrls: ['./reservation.component.scss']
})
export class ReservationComponent implements OnInit {
  datePartyForm!: FormGroup;
  slotForm!: FormGroup;
  detailsForm!: FormGroup;

  availableSlots: TimeSlot[] = [];
  selectedSlot: TimeSlot | null = null;
  loadingSlots = false;
  submitting = false;
  today = new Date();
  partySizes = Array.from({ length: 12 }, (_, i) => i + 1);

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private snackBar: MatSnackBar,
    private availabilityService: AvailabilityService,
    private reservationService: ReservationService
  ) {}

  ngOnInit(): void {
    this.datePartyForm = this.fb.group({
      date: [null, Validators.required],
      partySize: [null, Validators.required]
    });

    this.slotForm = this.fb.group({
      startTime: [null, Validators.required]
    });

    this.detailsForm = this.fb.group({
      guestName: ['', Validators.required],
      guestEmail: ['', [Validators.required, Validators.email]],
      guestPhone: ['', Validators.required],
      notes: ['']
    });
  }

  loadSlots(): void {
    const date = this.datePartyForm.get('date')?.value;
    const partySize = this.datePartyForm.get('partySize')?.value;
    if (!date || !partySize) return;

    this.loadingSlots = true;
    this.selectedSlot = null;
    this.slotForm.reset();

    const dateStr = this.formatDate(date);
    this.availabilityService.getSlots(dateStr, partySize).subscribe({
      next: (response) => {
        this.availableSlots = response.availableSlots;
        this.loadingSlots = false;
      },
      error: () => {
        this.loadingSlots = false;
      }
    });
  }

  selectSlot(slot: TimeSlot): void {
    this.selectedSlot = slot;
    this.slotForm.patchValue({
      startTime: slot.startTime
    });
  }

  submitReservation(): void {
    if (this.detailsForm.invalid) return;

    this.submitting = true;
    const date = this.formatDate(this.datePartyForm.get('date')?.value);

    this.reservationService.create({
      restaurantId: environment.restaurantId,
      guestName: this.detailsForm.get('guestName')?.value,
      guestEmail: this.detailsForm.get('guestEmail')?.value,
      guestPhone: this.detailsForm.get('guestPhone')?.value,
      partySize: this.datePartyForm.get('partySize')?.value,
      reservationDate: date,
      startTime: this.slotForm.get('startTime')?.value,
      notes: this.detailsForm.get('notes')?.value
    }).subscribe({
      next: (reservation) => {
        this.submitting = false;
        this.router.navigate(['/reservation', reservation.confirmationCode]);
      },
      error: () => {
        this.submitting = false;
      }
    });
  }

  private formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
}
