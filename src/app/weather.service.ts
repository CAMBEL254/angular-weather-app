import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {
  constructor(private http: HttpClient) {}

  getWeather(city: string): Observable<any> {
    // wttr.in provides a free JSON weather API without needing an API key!
    return this.http.get(`https://wttr.in/${encodeURIComponent(city)}?format=j1`);
  }
}
