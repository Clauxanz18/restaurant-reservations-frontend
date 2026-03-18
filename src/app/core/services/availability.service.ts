import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AvailabilityResponse } from '../models/reservation.model';

@Injectable({ providedIn: 'root' })
export class AvailabilityService {
  private baseUrl = `${environment.apiUrl}/restaurants/${environment.restaurantId}/availability`;

  constructor(private http: HttpClient) {}

  getSlots(date: string, partySize: number): Observable<AvailabilityResponse> {
    const params = new HttpParams()
      .set('date', date)
      .set('partySize', partySize);
    return this.http.get<AvailabilityResponse>(this.baseUrl, { params });
  }
}
