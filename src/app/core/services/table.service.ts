import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { RestaurantTable } from '../models/table.model';
import { PagedResponse } from '../models/paged-response.model';

@Injectable({ providedIn: 'root' })
export class TableService {
  private staffBaseUrl = `${environment.apiUrl}/staff/restaurants/${environment.restaurantId}/tables`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<PagedResponse<RestaurantTable>> {
    return this.http.get<PagedResponse<RestaurantTable>>(this.staffBaseUrl);
  }

  create(table: Partial<RestaurantTable>): Observable<RestaurantTable> {
    return this.http.post<RestaurantTable>(this.staffBaseUrl, table);
  }

  update(id: number, table: Partial<RestaurantTable>): Observable<RestaurantTable> {
    return this.http.put<RestaurantTable>(`${environment.apiUrl}/staff/tables/${id}`, table);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${environment.apiUrl}/staff/tables/${id}`);
  }
}
