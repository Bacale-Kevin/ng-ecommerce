import { Component, computed, input, signal } from '@angular/core';
import { Product } from '../../models/product';
import { ProductCard } from '../../components/product-card/product-card';
import { MatSidenavContainer, MatSidenavContent, MatSidenav } from '@angular/material/sidenav';
import { MatNavList, MatListItem, MatListItemTitle } from '@angular/material/list';
import { RouterLink } from '@angular/router';
import { TitleCasePipe } from '@angular/common';

@Component({
  selector: 'app-products-grid',
  imports: [
    ProductCard,
    MatSidenavContainer,
    MatSidenavContent,
    MatSidenav,
    MatNavList,
    MatListItem,
    MatListItemTitle,
    RouterLink,
    TitleCasePipe,
  ],
  template: ` <mat-sidenav-container>
      <mat-sidenav mode="side" opened="true">
        <div class="p-6">
          <h2 class="text-lg text-gray-900">Categories</h2>
          <mat-nav-list>
            @for (cat of categories(); track cat) {
            <mat-list-item
              class="my-2"
              [activated]="cat === category()"
              [routerLink]="['/products', cat]"
            >
              <span
                matListItemTitle
                class="font-medium"
                [class]="cat === category() ? '!text-white' : null"
                >{{ cat | titlecase }}</span
              >
            </mat-list-item>
            }
          </mat-nav-list>
        </div>
      </mat-sidenav>
      <mat-sidenav-content class="bg-gray-100 p-6 h-full">
        <h1 class="text-2xl font-bold text-gray-900 mb-1">{{ category() | titlecase }}</h1>
        <p class="text-base text-gray-600 mb-6">{{ filteredProduct().length }} products found</p>
        <div class="responsive-grid">
          @for (product of filteredProduct(); track product.id) {
          <app-product-card [product]="product" />
          }
        </div>
      </mat-sidenav-content>
    </mat-sidenav-container>

    <div class="bg-gray-100 p-6 h-full"></div>`,
  styles: ``,
})
export default class ProductsGrid {
  category = input<string>('all');

  products = signal<Product[]>([
    {
      id: '1',
      name: 'Wireless Bluetooth Headphones',
      price: 89.99,
      imageUrl: 'https://picsum.photos/id/1080/300/300',
      rating: 4.5,
      reviewCount: 128,
      inStock: true,
      category: 'electronics',
      description:
        'High-quality wireless headphones with noise cancellation and 30-hour battery life for immersive audio experience.',
    },
    {
      id: '2',
      name: 'Classic Cotton T-Shirt',
      price: 24.99,
      imageUrl: 'https://picsum.photos/id/21/300/300',
      rating: 4.2,
      reviewCount: 89,
      inStock: true,
      category: 'clothing',
      description:
        'Comfortable 100% cotton t-shirt available in multiple colors, perfect for everyday wear.',
    },
    {
      id: '3',
      name: 'Stainless Steel Water Bottle',
      price: 32.5,
      imageUrl: 'https://picsum.photos/id/30/300/300',
      rating: 4.7,
      reviewCount: 256,
      inStock: false,
      category: 'sports & Outdoors',
      description:
        'Durable insulated water bottle that keeps drinks cold for 24 hours or hot for 12 hours.',
    },
    {
      id: '4',
      name: 'Mechanical Gaming Keyboard',
      price: 129.99,
      imageUrl: 'https://picsum.photos/id/180/300/300',
      rating: 4.8,
      reviewCount: 312,
      inStock: true,
      category: 'electronics',
      description:
        'RGB mechanical keyboard with customizable keys and fast response time for competitive gaming.',
    },
    {
      id: '5',
      name: 'Organic Coffee Beans',
      price: 18.75,
      imageUrl: 'https://picsum.photos/id/312/300/300',
      rating: 4.4,
      reviewCount: 167,
      inStock: true,
      category: 'food & Beverages',
      description:
        'Premium organic Arabica coffee beans, medium roast with notes of chocolate and caramel.',
    },
    {
      id: '6',
      name: 'Yoga Mat Premium',
      price: 45.0,
      imageUrl: 'https://picsum.photos/id/96/300/300',
      rating: 4.6,
      reviewCount: 203,
      inStock: true,
      category: 'sports & Outdoors',
      description:
        'Non-slip eco-friendly yoga mat with excellent cushioning and alignment markers for perfect poses.',
    },
    {
      id: '7',
      name: 'Smart Fitness Watch',
      price: 199.99,
      imageUrl: 'https://picsum.photos/id/65/300/300',
      rating: 4.3,
      reviewCount: 421,
      inStock: true,
      category: 'electronics',
      description:
        'Advanced fitness tracker with heart rate monitoring, GPS, and smartphone connectivity.',
    },
    {
      id: '8',
      name: 'Ceramic Plant Pot',
      price: 28.99,
      imageUrl: 'https://picsum.photos/id/292/300/300',
      rating: 4.1,
      reviewCount: 74,
      inStock: false,
      category: 'home & Garden',
      description:
        'Handcrafted ceramic pot with drainage hole, perfect for indoor plants and succulents.',
    },
    {
      id: '9',
      name: 'Wireless Phone Charger',
      price: 39.99,
      imageUrl: 'https://picsum.photos/id/258/300/300',
      rating: 4.0,
      reviewCount: 156,
      inStock: true,
      category: 'electronics',
      description:
        'Fast wireless charging pad compatible with all Qi-enabled devices with safety protection.',
    },
    {
      id: '10',
      name: 'Leather Wallet',
      price: 59.95,
      imageUrl: 'https://picsum.photos/id/209/300/300',
      rating: 4.9,
      reviewCount: 98,
      inStock: true,
      category: 'accessories',
      description:
        'Genuine leather wallet with multiple card slots and RFID protection for security.',
    },
  ]);

  filteredProduct = computed(() => {
    if (this.category() === 'all') return this.products();
    return this.products().filter((p) => p.category === this.category().toLowerCase());
  });

  categories = signal<string[]>(['all', 'electronics', 'clothing', 'accessories', 'home']);
}
