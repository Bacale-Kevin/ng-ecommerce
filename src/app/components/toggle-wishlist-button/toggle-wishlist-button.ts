import { Component, computed, inject, input } from '@angular/core';
import { Product } from '../../models/product';
import { MatIcon } from "@angular/material/icon";
import { EcommerceStore } from '../../ecommerce-store';

@Component({
  selector: 'app-toggle-wishlist-button',
  imports: [MatIcon],
  template: `
    <button
      class="!absolute z-10 top-3 right-3 w-10 h-10 rounded-full !bg-white border-0 shadow-md flex items-center justify-center cursor-pointer transition-all duration-200 hover:scale-110 hover:shadow-lg"
      matIconButton
      [class]="isInWishList() ? '!text-red-500' : '!text-gray-400'"
      (click)="toggleWishList(product())"
    >
      <mat-icon>{{ isInWishList() ? 'favorite' : 'favorite_border' }}</mat-icon>
    </button>
  `,
  styles: ``,
})
export class ToggleWishlistButton {
  product = input.required<Product>();
  store = inject(EcommerceStore);

  isInWishList = computed(() => this.store.wishListItems().find((p) => p.id === this.product().id));

  toggleWishList(product: Product) {
    if (this.isInWishList()) {
      this.store.removeFromWishList(product);
    } else {
      this.store.addToWishList(product);
    }
  }
}
