import { Component, signal } from '@angular/core';
import {RouterLink, RouterLinkActive, RouterOutlet} from '@angular/router';
import {GalleryListComponent} from './gallery-list-component/gallery-list-component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, GalleryListComponent, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Midterm-Review');
}
