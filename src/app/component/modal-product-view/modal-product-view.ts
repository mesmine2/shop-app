import { Component, input, output } from '@angular/core';
import { Product } from '../../models/product.model';
import { DatePipe } from '@angular/common';
@Component({
  selector: 'app-modal-product-view',
  imports: [DatePipe],
  templateUrl: './modal-product-view.html',
  styleUrl: './modal-product-view.css',
})
export class ModalProductView {
  // INPUT : reçoit le produit à afficher
  product = input<Product>();
  // OUTPUT : signal au parent de fermer le modal
  close = output<void>();
  onCloseClick() {
    this.close.emit();
  }
  // NOUVEAU output : ajout aux favoris
  favoriteAdded = output<Product>();
  onAddToFavorites() {
    const p = this.product();
    if (p) {
      this.favoriteAdded.emit(p);
    }
  }

  favorites = input<Product[]>([]); //reçu du parent
  isAlreadyFavorite(): boolean {
    const p = this.product();
    if (!p) return false;
    return this.favorites().some((fav) => fav.id === p.id);
  }
}
