import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AvailableSlot } from '../models/reservation.model';

@Injectable({ providedIn: 'root' })
export class AvailabilityService {
  private baseUrl = `${environment.apiUrl}/availability`;

  constructor(private http: HttpClient) {}

  getSlots(date: string, partySize: number): Observable<AvailableSlot[]> {
    const params = new HttpParams()
      .set('restaurantId', environment.restaurantId)
      .set('date', date)
      .set('partySize', partySize);
    return this.http.get<AvailableSlot[]>(this.baseUrl, { params });
  }
}
