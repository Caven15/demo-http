import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ContactApi {
  private http = inject(HttpClient);
  private readonly _apiUrl = 'https://random-word-api.herokuapp.com/word';

  getWords(count: number = 10): Observable<string[]> {
    return this.http.get<string[]>(`${this._apiUrl}?number=${count}`);
  }
}
