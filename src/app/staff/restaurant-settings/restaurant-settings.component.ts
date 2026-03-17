import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { RestaurantService } from '../../core/services/restaurant.service';

@Component({
  selector: 'app-restaurant-settings',
  standalone: false,
  templateUrl: './restaurant-settings.component.html',
  styleUrls: ['./restaurant-settings.component.scss']
})
export class RestaurantSettingsComponent implements OnInit {
  form!: FormGroup;
  loading = true;
  saving = false;

  timezones = [
    'America/New_York',
    'America/Chicago',
    'America/Denver',
    'America/Los_Angeles',
    'America/Phoenix',
    'America/Anchorage',
    'Pacific/Honolulu',
    'Europe/London',
    'Europe/Paris',
    'Europe/Berlin',
    'Asia/Tokyo',
    'Asia/Shanghai',
    'Asia/Kolkata',
    'Australia/Sydney',
    'UTC'
  ];

  constructor(
    private fb: FormBuilder,
    private restaurantService: RestaurantService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      name: ['', Validators.required],
      address: ['', Validators.required],
      phone: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      timezone: ['', Validators.required],
      openingTime: ['', [Validators.required, Validators.pattern(/^\d{2}:\d{2}$/)]],
      closingTime: ['', [Validators.required, Validators.pattern(/^\d{2}:\d{2}$/)]],
      defaultReservationDuration: [60, [Validators.required, Validators.min(15), Validators.max(480)]]
    });

    this.loadRestaurant();
  }

  private loadRestaurant(): void {
    this.restaurantService.get().subscribe({
      next: (restaurant) => {
        this.form.patchValue(restaurant);
        this.loading = false;
      },
      error: () => {
        this.snackBar.open('Failed to load restaurant settings', 'OK', { duration: 3000 });
        this.loading = false;
      }
    });
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving = true;
    this.restaurantService.update(this.form.value).subscribe({
      next: () => {
        this.snackBar.open('Restaurant settings saved successfully', 'OK', { duration: 3000 });
        this.saving = false;
      },
      error: () => {
        this.snackBar.open('Failed to save restaurant settings', 'OK', { duration: 3000 });
        this.saving = false;
      }
    });
  }
}
