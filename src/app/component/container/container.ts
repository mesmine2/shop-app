import { Component,output } from '@angular/core';
import { ProductList } from '../product-list/product-list';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-container',
  standalone: true,
  imports: [ProductList],
  templateUrl: './container.html',
  styleUrls: ['./container.css'],
})
export class Container {
  favoriteAdded = output<Product>();
  onFavoriteAdded(product: Product) {
    this.favoriteAdded.emit(product);
  }
}
