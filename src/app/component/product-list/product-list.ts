import { Component, signal } from '@angular/core';
import { ProductItem } from '../product-item/product-item';
import { Product } from '../../models/product.model';
import { CurrencyPipe, DatePipe, JsonPipe, UpperCasePipe } from '@angular/common';
@Component({
  selector: 'app-product-list',
  imports: [ProductItem, CurrencyPipe, UpperCasePipe, DatePipe, JsonPipe],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
   formatPrice(price: number): string {
    return price + ' FCFA';
  }
  products = signal<Product[]>([
    {
      id: 1,
      name: 'Robe traditionnelle',
      description: 'Tissée à la main, motifs Bamiléké',
      soldPrice: 22000,
      regularPrice: 28000,
      imageUrl: '/assets/images/products/product-1.jpg',
      createAt: new Date('2026-01-15'),
      categories: ['vêtement', 'femme', 'traditionnel'],
    },
    {
      id: 2,
      name: 'Bijoux diamant',
      description: 'Made in Cameroun',
      soldPrice: 10000,
      regularPrice: 12000,
      imageUrl: '/assets/images/products/product-2.jpg',
      createAt: new Date('2026-02-10'),
      categories: ['accessoire', 'artisanat'],
    },
    {
      id: 3,
      name: 'Paires hommes',
      description: 'Fabrication authentique et agreable',
      soldPrice: 14000,
      regularPrice: 15000,
      imageUrl: '/assets/images/products/product-3.jpg',
      createAt: new Date('2026-07-10'),
      categories: ['Hommes'],
    },
    {
      id: 4,
      name: 'Boubou homme',
      soldPrice: 15000,
      description: 'Soie Camerounaise',
      regularPrice: 17000,
      imageUrl: '/assets/images/products/product-4.jpg',
      createAt: new Date('2026-07-11'),
      categories: ['Vetement', 'Hommes', 'Traditionnel'],
    },
    {
      id: 5,
      name: 'Bijou perlé',
      soldPrice: 8500,
      description: 'Bijoux en perles faits main,créations uniques & personnalisables',
      imageUrl: '/assets/images/products/product-5.jpg',
      regularPrice: 10000,
      createAt: new Date('2026-07-12'),
      categories: ['Colliers', 'Bracelets', "Boucles d'oreilles"],
    },
    {
      id: 6,
      name: 'Tissu pagne',
      soldPrice: 10000,
      description:
        'Tissu pagne authentique aux couleurs vibrantes et motifs traditionnels. Idéal pour vos créations couture, tenues africaines et accessoires. ',
      imageUrl: '/assets/images/products/product-6.jpg',
      regularPrice: 12000,
      createAt: new Date('2026-07-15'),
      categories: ['Wax authentique'],
    },
    {
      id: 7,
      name: 'Chapeau Bamiléké',
      soldPrice: 10000,
      description: 'Chapeau Bamiléké authentique, symbole de prestige et de tradition royale',
      imageUrl: '/assets/images/products/product-7.jpg',
      regularPrice: 23000,
      createAt: new Date('2026-07-16'),
      categories: ['Chapeaux traditionnels', 'Coiffes royales', 'Accessoires Bamiléké'],
    },
    {
      id: 8,
      name: 'Sacs traditionnel',
      soldPrice: 9500,
      description:
        'Rendre votre style unique et Authentique. Originalité à petit prix.',
      imageUrl: '/assets/images/products/product-8.jpg',
      regularPrice: 11000,
      createAt: new Date('2026-07-27'),
      categories: ['Sacs'],
    },
  ]);
}
