import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Reservation, CreateReservationRequest } from '../models/reservation.model';
import { PagedResponse } from '../models/paged-response.model';

@Injectable({ providedIn: 'root' })
export class ReservationService {
  private baseUrl = `${environment.apiUrl}/reservations`;

  constructor(private http: HttpClient) {}

  create(request: CreateReservationRequest): Observable<Reservation> {
    return this.http.post<Reservation>(
      `${environment.apiUrl}/restaurants/${environment.restaurantId}/reservations`,
      request
    );
  }

  staffCreate(request: CreateReservationRequest): Observable<Reservation> {
    return this.http.post<Reservation>(`${environment.apiUrl}/staff/reservations`, request);
  }

  getByCode(code: string): Observable<Reservation> {
    return this.http.get<Reservation>(`${this.baseUrl}/${code}`);
  }

  getByRestaurant(date?: string, status?: string, page = 0, size = 20): Observable<PagedResponse<Reservation>> {
    let params = new HttpParams()
      .set('restaurantId', environment.restaurantId)
      .set('page', page)
      .set('size', size);
    if (date) params = params.set('date', date);
    if (status) params = params.set('status', status);
    return this.http.get<PagedResponse<Reservation>>(
      `${environment.apiUrl}/staff/reservations`, { params }
    );
  }

  updateStatus(id: number, status: string): Observable<Reservation> {
    return this.http.patch<Reservation>(`${environment.apiUrl}/staff/reservations/${id}/status`, { status });
  }

  update(id: number, reservation: Partial<Reservation>): Observable<Reservation> {
    return this.http.put<Reservation>(`${environment.apiUrl}/staff/reservations/${id}`, reservation);
  }

  cancel(code: string): Observable<Reservation> {
    return this.http.patch<Reservation>(`${this.baseUrl}/${code}/cancel`, {});
  }
}
