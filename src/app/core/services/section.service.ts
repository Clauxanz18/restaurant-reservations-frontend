import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Section } from '../models/section.model';

@Injectable({ providedIn: 'root' })
export class SectionService {
  private baseUrl = `${environment.apiUrl}/restaurants/${environment.restaurantId}/sections`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Section[]> {
    return this.http.get<Section[]>(this.baseUrl);
  }

  create(section: Partial<Section>): Observable<Section> {
    return this.http.post<Section>(this.baseUrl, section);
  }

  update(id: number, section: Partial<Section>): Observable<Section> {
    return this.http.put<Section>(`${this.baseUrl}/${id}`, section);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
