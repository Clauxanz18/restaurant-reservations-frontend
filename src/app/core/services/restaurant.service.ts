import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Restaurant } from '../models/restaurant.model';

@Injectable({ providedIn: 'root' })
export class RestaurantService {
  private baseUrl = `${environment.apiUrl}/restaurants`;

  constructor(private http: HttpClient) {}

  get(): Observable<Restaurant> {
    return this.http.get<Restaurant>(`${this.baseUrl}/${environment.restaurantId}`);
  }

  update(restaurant: Partial<Restaurant>): Observable<Restaurant> {
    return this.http.put<Restaurant>(
      `${environment.apiUrl}/staff/restaurants/${environment.restaurantId}`,
      restaurant
    );
  }
}
