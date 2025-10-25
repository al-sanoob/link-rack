import { Component } from '@angular/core';
import { Collection, LinkService } from '../../services/link';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-collections',
  imports: [CommonModule, MatCardModule, MatListModule, MatIconModule],
  templateUrl: './collections.html',
  styleUrl: './collections.scss',
})
export class Collections {

   constructor(private linkService: LinkService) {}

  get collections(): Collection[] {
    return this.linkService.collections();
  }

}
