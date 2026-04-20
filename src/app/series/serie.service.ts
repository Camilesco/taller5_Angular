import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError } from 'rxjs';
import { Serie } from './serie';

@Injectable({
  providedIn: 'root'
})
export class SerieService {
  private readonly seriesUrl = 'assets/series.json';
  private readonly fallbackSeriesUrl = 'series.json';

  constructor(private http: HttpClient) { }

  getSeries(): Observable<Serie[]> {
    return this.http.get<Serie[]>(this.seriesUrl).pipe(
      catchError(() => this.http.get<Serie[]>(this.fallbackSeriesUrl))
    );
  }
}
