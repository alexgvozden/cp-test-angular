import { Component, signal } from '@angular/core';
import { tipAt } from './tips';

@Component({
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  private index = 0;
  protected readonly shown = signal(tipAt(0));

  protected next() {
    this.index += 1;
    this.shown.set(tipAt(this.index));
  }
}
