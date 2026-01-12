import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Marker } from '../models/marker';

@Injectable({
  providedIn: 'root'
})
export class MarkerService {

  private apiUrl = 'http://localhost:8080/api/markers';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Marker[]> {
    return this.http.get<Marker[]>(this.apiUrl);
  }

  create(marker: Marker): Observable<Marker> {
    return this.http.post<Marker>(this.apiUrl, marker);
  }

  update(id: number, marker: Marker): Observable<Marker> {
    return this.http.put<Marker>(`${this.apiUrl}/${id}`, marker);
  }

  delete(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
