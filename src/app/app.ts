import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AddLink } from './components/add-link/add-link';
import { LinkList } from './components/link-list/link-list';
import { Collections } from './components/collections/collections';
import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  selector: 'app-root',
  imports: [LinkList, AddLink, Collections, MatToolbarModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('link-rack');
}
