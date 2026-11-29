import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Reservation } from '../core/models/reservation';

@Injectable({ providedIn: 'root' })
export class ReservationService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api/reservations';

  getMine(): Observable<Reservation[]> {
    return this.http.get<Reservation[]>(`${this.apiUrl}/mine`);
  }

  create(equipment_id: number, start_date: string, end_date: string): Observable<Reservation> {
    return this.http.post<Reservation>(this.apiUrl, { equipment_id, start_date, end_date });
  }

  remove(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}