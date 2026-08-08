import { Component, input, output } from '@angular/core';
import { Product } from '../../models/product.model';
import { DatePipe } from '@angular/common';
@Component({
  selector: 'app-product-item',
  imports: [DatePipe],
  templateUrl: './product-item.html',
  styleUrls: ['./product-item.css'],
})
export class ProductItem {
  product = input.required<Product>();
  // Output : signal vers le parent qu'on a cliqué
  displayProductViewModal = output<Product>();
  onProductClick() {
    this.displayProductViewModal.emit(this.product());
  }

}
