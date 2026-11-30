import { Component, signal } from '@angular/core';
import { RouterOutlet} from '@angular/router';
import {Nav} from './components/img/img';

@Component({
  imports: [Nav, RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Lumbro-store');
}
