import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DataService {

  weatherData: any;

  constructor() { }

  setData(data: any) {
    this.weatherData = data;
  }

  getData() {
    return this.weatherData;
  }

  private favorites: any[] = [];

getFavorites() {
  const data = localStorage.getItem('favorites');

  if (data) {
    this.favorites = JSON.parse(data);
  }

  return this.favorites;
}

addFavorite(city: any) {

  const favorites = this.getFavorites();

  const exists = favorites.find(
    item => item.name === city.name
  );

  if (!exists) {
    favorites.push(city);

    localStorage.setItem(
      'favorites',
      JSON.stringify(favorites)
    );
  }
}

  removeFavorite(city: any) {

    const favorites = this.getFavorites().filter(
      item => item.name !== city.name
    );

   localStorage.setItem(
    'favorites',
    JSON.stringify(favorites)
    );

   this.favorites = favorites;
  }
}


