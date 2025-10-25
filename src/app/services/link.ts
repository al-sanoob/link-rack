import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LinkService {
  private linksSignal = signal<LinkItem[]>([]);
  private collectionsSignal = signal<Collection[]>([
    { id: 1, name: 'Unsorted' },
    { id: 2, name: 'Work' },
    { id: 3, name: 'Personal' },
  ]);

  get links() {
    return this.linksSignal.asReadonly();
  }

  get collections() {
    return this.collectionsSignal.asReadonly();
  }

  addLink(link: Omit<LinkItem, 'id'>) {
    const id = Date.now();
    this.linksSignal.update((links) => [...links, { id, ...link }]);
    this.addCollectionIfNotExist(link.collection);
  }

  private addCollectionIfNotExist(name: string) {
    const exists = this.collectionsSignal().some(c => c.name === name);
    if (!exists) {
      const id = Date.now();
      this.collectionsSignal.update(c => [...c, { id, name }]);
    }
  }

  deleteLink(id: number) {
    this.linksSignal.update((links) => links.filter((l) => l.id !== id));
  }
}

export interface LinkItem {
  id: number;
  title: string;
  url: string;
  collection: string;
  tags: string[];
}

export interface Collection {
  id: number;
  name: string;
}