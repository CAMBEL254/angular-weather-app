import { Component, signal } from '@angular/core';
import { WeatherService } from './weather.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  public cityQuery = 'London';
  public weatherData = signal<any>(null);
  public isLoading = signal<boolean>(false);
  public errorMessage = signal<string>('');

  constructor(private weatherService: WeatherService) {
    this.searchWeather(); // Load default on init
  }

  searchWeather() {
    if (!this.cityQuery.trim()) return;
    
    this.isLoading.set(true);
    this.errorMessage.set('');
    
    this.weatherService.getWeather(this.cityQuery).subscribe({
      next: (data) => {
        this.weatherData.set(data);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.errorMessage.set('Could not fetch weather data. Try another city.');
        this.isLoading.set(false);
        this.weatherData.set(null);
      }
    });
  }
}
