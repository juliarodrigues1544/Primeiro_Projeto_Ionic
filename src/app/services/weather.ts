import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';



@Injectable({
  providedIn: 'root'
})
export class WeatherService {

  apiKey = environment.weatherApiKey;

  constructor(private http: HttpClient) { }

  getWeather(city: string) {
    return this.http.get(
  `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${this.apiKey}&units=metric&lang=pt_br`
);
  }
}

