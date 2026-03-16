import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReservationStatus } from '../../../core/models/reservation.model';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  imports: [CommonModule],
  template: `<span class="badge" [ngClass]="status.toLowerCase()">{{ status.replace('_', ' ') }}</span>`,
  styles: [`
    .badge {
      padding: 4px 12px;
      border-radius: 12px;
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .pending { background: #fff3e0; color: #e65100; }
    .confirmed { background: #e3f2fd; color: #1565c0; }
    .seated { background: #e8f5e9; color: #2e7d32; }
    .completed { background: #f5f5f5; color: #616161; }
    .cancelled { background: #ffebee; color: #c62828; }
    .no_show { background: #fbe9e7; color: #bf360c; }
  `]
})
export class StatusBadgeComponent {
  @Input() status!: ReservationStatus;
}
