import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Country} from '../interfaces/country.interface';
import {combineLatest, Observable, of} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CountryService {

  private url = 'https://restcountries.com/v3.1';
  http = inject(HttpClient)

  private _regions= [
    'Africa',
    'Americas',
    'Asia',
    'Europe',
    'Oceania'
  ];

  get regions() {
    return [...this._regions];
  }

  getCountriesByRegion(region: string) {
    const url = `${this.url}/region/${region}?fields=cca3,name,borders`;
    return this.http.get<Country[]>(url);
  }

  getCountryByAlphaCode(alphaCode: string): Observable<Country> {
    const url = `${this.url}/alpha/${alphaCode}?fields=cca3,name,borders`;
    return this.http.get<Country>(url);

  }

  getCountryNamesByCodeArray(countryCodes : string[]): Observable<Country[]> {
    if (!countryCodes || countryCodes.length === 0) return of([]);

    const countriesRequest: Observable<Country>[] = [];

    countryCodes.forEach(code => {
      console.log(code)
      const request = this.getCountryByAlphaCode(code);
      countriesRequest.push(request);
    });

    return combineLatest(countriesRequest);
  }

}
