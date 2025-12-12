import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ListeMots } from "./shared/liste-mots/liste-mots";

@Component({
  selector: 'app-root',
  imports: [ListeMots],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('demo-http');
}
