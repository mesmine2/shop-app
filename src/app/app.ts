import { Component, signal } from '@angular/core';
import { Header } from './component/header/header';
import { Container } from './component/container/container';
import { Footer } from './component/footer/footer';
import { Product } from './models/product.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Header, Container, Footer],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App {
  protected readonly title = signal('shop-app');
  favoritesCount = signal(0);
  onFavoriteAdded(product: Product) {
    this.favoritesCount.update((count) => count + 1);
    console.log('Total favoris :', this.favoritesCount());
  }
}
