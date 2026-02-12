import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AnalyticsVisit, TrackVisitRequest, AnalyticsStats } from '../models/analytics.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AnalyticsService {
  private apiUrl = `${environment.apiUrl}/analytics`;

  constructor(private http: HttpClient) {}

  trackVisit(page: string, referrer?: string): Observable<AnalyticsVisit> {
    const data: TrackVisitRequest = { page, referrer };
    return this.http.post<AnalyticsVisit>(`${this.apiUrl}/track`, data);
  }

  getStats(): Observable<AnalyticsStats> {
    return this.http.get<AnalyticsStats>(`${this.apiUrl}/stats`);
  }

  getRecentVisits(): Observable<AnalyticsVisit[]> {
    return this.http.get<AnalyticsVisit[]>(`${this.apiUrl}/recent`);
  }
}
