import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton } from '@ionic/angular/standalone';



import { DataService } from '../services/data.service'; // ajuste o caminho se necessário

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonButton
],
})
export class Tab1Page {

  favorites: any[] = [];

  constructor(
    private dataService: DataService,
    private router: Router
  ) {}

  ionViewWillEnter() {
    this.favorites = this.dataService.getFavorites();
  }

  openDetails(city: any) {
    this.dataService.setData(city);
    this.router.navigate(['/tabs/tab3']);
  }

  removeFavorite(city: any) {
  this.dataService.removeFavorite(city);
  this.favorites = this.dataService.getFavorites();
  }

}