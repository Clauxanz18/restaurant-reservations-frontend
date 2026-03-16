import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { RestaurantTable } from '../models/table.model';

@Injectable({ providedIn: 'root' })
export class TableService {
  private baseUrl = `${environment.apiUrl}/restaurants/${environment.restaurantId}/tables`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<RestaurantTable[]> {
    return this.http.get<RestaurantTable[]>(this.baseUrl);
  }

  getBySection(sectionId: number): Observable<RestaurantTable[]> {
    return this.http.get<RestaurantTable[]>(`${this.baseUrl}?sectionId=${sectionId}`);
  }

  create(table: Partial<RestaurantTable>): Observable<RestaurantTable> {
    return this.http.post<RestaurantTable>(this.baseUrl, table);
  }

  update(id: number, table: Partial<RestaurantTable>): Observable<RestaurantTable> {
    return this.http.put<RestaurantTable>(`${this.baseUrl}/${id}`, table);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
