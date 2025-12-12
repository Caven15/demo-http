import { Component, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ContactApi } from '../../core/services/contact-api';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-liste-mots',
  imports: [AsyncPipe],
  templateUrl: './liste-mots.html',
  styleUrl: './liste-mots.scss',
})
export class ListeMots {
  private wordService = inject(ContactApi);

  public words: Observable<string[]>;

  constructor() {
    this.words = this.wordService.getWords(10);
  }

  public refresh(): void {
    this.words = this.wordService.getWords(10);
  }
}
