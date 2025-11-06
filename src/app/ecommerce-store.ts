import { computed, inject } from '@angular/core';
import { Product } from './models/product';
import {
  patchState,
  signalMethod,
  signalStore,
  withComputed,
  withMethods,
  withState,
} from '@ngrx/signals';
import { produce } from 'immer';
import { Toaster } from './service/toaster';

//Interface
export type EcommerceState = {
  products: Product[];
  category: string;
  wishListItems: Product[];
};

export const EcommerceStore = signalStore(
  {
    providedIn: 'root', // this store is provided at the root level and it's available on every component
  },

  //initial default values using withState
  withState({
    products: [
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
    ],
    category: 'all',
    wishListItems: [],
  } as EcommerceState),

  //withComputed holds reactive values that needs to be re-rendered
  withComputed(({ category, products, wishListItems }) => ({
    filteredProduct: computed(() => {
      if (category() === 'all') return products();

      return products().filter((p) => p.category === category().toLowerCase());
    }),
    wishListCount: computed(() => wishListItems().length),
  })),

  withMethods((store, toaster = inject(Toaster)) => ({
    setCategory: signalMethod<string>((category: string) => {
      patchState(store, { category });
    }),
    addToWishList: (product: Product) => {
      // The 'produce' from immerjs makes a copy of the wishListItems
      const updatedWishListItems = produce(store.wishListItems(), (draf) => {
        if (!draf.find((p) => p.id === product.id)) {
          draf.push(product);
        }
      });

      patchState(store, { wishListItems: updatedWishListItems });
      toaster.success('Product added to wishlist');
    },
    removeFromWishList: (product: Product) => {
      patchState(store, {
        wishListItems: store.wishListItems().filter((p) => p.id !== product.id),
      });
      toaster.success('Product removed from wishlist');
    },
    clearWishlist: () => {
      patchState(store, {
        wishListItems: [],
      });
      toaster.success(' All product removed from wishlist');
    },
  }))
);
