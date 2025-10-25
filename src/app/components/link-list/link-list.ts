import { Component } from '@angular/core';
import { LinkService } from '../../services/link';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-link-list',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatChipsModule],
  templateUrl: './link-list.html',
  styleUrl: './link-list.scss',
})
export class LinkList {

  links: any;

  constructor(private linkService: LinkService) {
    this.links = this.linkService.links;
  }
}
