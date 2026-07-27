import { Component } from '@angular/core';
import { ProductItem } from '../product-item/product-item';
import { Product } from '../../models/product.model';
@Component({
  selector: 'app-product-list',
  imports: [ProductItem],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
  products: Product[] = [
    {
      id: 1,
      name: 'Robe traditionnelle',
      price: 15000,
      image: '/assets/images/products/product-1.jpg',
      oldPrice:18000,
    },
    { id: 2, name: 'Bijoux diamant', price: 12000, image: '/assets/images/products/product-2.jpg', oldPrice:15000 },
    {
      id: 3,
      name: 'Chaussures nike',
      price: 18000,
      image: '/assets/images/products/product-3.jpg',
      oldPrice:19000
    },
    { id: 4, name: 'Boubou homme', price: 35000, image: '/assets/images/products/product-4.jpg' , oldPrice:37000},
    { id: 5, name: 'Bijou perlé', price: 8500, image: '/assets/images/products/product-5.jpg', oldPrice:10000 },
    { id: 6, name: 'Tissu pagne', price: 15000, image: '/assets/images/products/product-6.jpg' , oldPrice:16000},
    {
      id: 7,
      name: 'Chapeau Bamiléké',
      price: 22000,
      image: '/assets/images/products/product-7.jpg',
      oldPrice:23000
    },
    { id: 8, name: 'Decoration maison', price: 9500, image: '/assets/images/products/product-8.jpg', oldPrice:11000 },
  ];
}
