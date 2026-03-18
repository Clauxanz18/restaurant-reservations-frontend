import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Section } from '../models/section.model';
import { PagedResponse } from '../models/paged-response.model';

@Injectable({ providedIn: 'root' })
export class SectionService {
  private staffBaseUrl = `${environment.apiUrl}/staff/restaurants/${environment.restaurantId}/sections`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<PagedResponse<Section>> {
    return this.http.get<PagedResponse<Section>>(this.staffBaseUrl);
  }

  create(section: Partial<Section>): Observable<Section> {
    return this.http.post<Section>(this.staffBaseUrl, section);
  }

  update(id: number, section: Partial<Section>): Observable<Section> {
    return this.http.put<Section>(`${environment.apiUrl}/staff/sections/${id}`, section);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${environment.apiUrl}/staff/sections/${id}`);
  }
}
