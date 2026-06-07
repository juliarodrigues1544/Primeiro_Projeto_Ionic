import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonInput, IonButton, IonSpinner, IonCard, IonItem, IonCardHeader, IonCardTitle, IonCardContent, IonText } from '@ionic/angular/standalone';
import { ExploreContainerComponent } from '../explore-container/explore-container.component';
import { WeatherService } from '../services/weather';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { Router } from '@angular/router';
import { DataService } from '../services/data.service';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
 imports: [
    IonHeader,
    FormsModule,
    IonToolbar,
    IonTitle,
    IonContent,
    ExploreContainerComponent,
    IonInput,
    IonButton,
    IonSpinner,
    IonCard,
    IonItem,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonText,
    CommonModule
]})
export class Tab2Page {

   city: string = '';
  weatherData: any;
  loading: boolean = false;
  errorMessage: string = '';

constructor(
  private weatherService: WeatherService,
  private dataService: DataService,
  private router: Router
) {}

openDetails() {
  this.dataService.setData(this.weatherData);

  this.router.navigate(['/tabs/tab3']);
}

  searchWeather() {

    this.loading = true;
    this.errorMessage = '';

    this.weatherService.getWeather(this.city)
      .subscribe({
        next: (data) => {
          this.weatherData = data;
          this.loading = false;
        },

        error: () => {
          this.errorMessage = 'Cidade não encontrada.';
          this.loading = false;
        }
      });
  }

  favoriteCity() {
  this.dataService.addFavorite(this.weatherData);
}
}