import { Component } from '@angular/core';
import { LinkService } from '../../services/link';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-add-link',
  imports: [CommonModule, FormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './add-link.html',
  styleUrl: './add-link.scss',
})
export class AddLink {

  title = '';
  url = '';
  collection = '';
  tags = '';

  constructor(private linkService: LinkService) {}

  add() {
    if (!this.url.trim()) return;
    this.linkService.addLink({
      title: this.title || this.url,
      url: this.url,
      collection: this.collection || 'Unsorted',
      tags: this.tags.split(',').map((t) => t.trim()).filter(Boolean),
    });
    this.title = this.url = this.collection = this.tags = '';
  }

}
