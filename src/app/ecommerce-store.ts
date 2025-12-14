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
import { CartItem } from './models/cart';
import { MatDialog } from '@angular/material/dialog';
import { SignInDialog } from './components/sign-in-dialog/sign-in-dialog';
import { SigInParams, SignUpParams, User } from './models/user';
import { Router } from '@angular/router';
import { Order } from './models/order';
import { withStorageSync } from '@angular-architects/ngrx-toolkit';

//Interface
export type EcommerceState = {
  products: Product[];
  category: string;
  wishListItems: Product[];
  cartItems: CartItem[];
  user: User | undefined;
  loading: boolean;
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
    cartItems: [],
    user: undefined,
    loading: false,
  } as EcommerceState),

  withStorageSync({
    key: 'modern-store',
    select: ({ wishListItems, cartItems, user }) => ({ wishListItems, cartItems, user }),
  }),

  //withComputed holds reactive values that needs to be re-rendered
  withComputed(({ category, products, wishListItems, cartItems }) => ({
    filteredProduct: computed(() => {
      if (category() === 'all') return products();

      return products().filter((p) => p.category === category().toLowerCase());
    }),
    wishListCount: computed(() => wishListItems().length),
    // accumulator is the previous value with initial value set to 0 + plus current quantity.
    // So when the quantity changes we add the previous quantity plus the current one to get the total cartItems count
    cartItemsCount: computed(() => cartItems().reduce((acc, item) => acc + item.quantity, 0)),
  })),

  withMethods(
    (store, toaster = inject(Toaster), matDialog = inject(MatDialog), router = inject(Router)) => ({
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

      addToCart: (product: Product, quantity = 1) => {
        //checking if the product already exist in the cartItems if it does not exist '-1' is returned
        const existingItemIndex = store.cartItems().findIndex((i) => i.product.id === product.id);

        const updatedCartItems = produce(store.cartItems(), (draft) => {
          //In case there's already a product in the cardItems just update the quantity
          if (existingItemIndex !== -1) {
            draft[existingItemIndex].quantity += quantity; //Increase the quantity by 1
            return; // after updating the quantity return
          }

          // Add product and quantity to cartItem
          draft.push({
            product: product,
            quantity: quantity,
          });
        });

        patchState(store, { cartItems: updatedCartItems });
        toaster.success(existingItemIndex !== -1 ? 'Product added again' : 'Product added to cart');
        console.log(store.cartItems());
      },

      setItemQuantity(params: { productId: string; quantity: number }) {
        const index = store.cartItems().findIndex((c) => c.product.id === params.productId);
        const updated = produce(store.cartItems(), (draft) => {
          draft[index].quantity = params.quantity;
        });

        patchState(store, { cartItems: updated });
      },

      addAllWishListToCart: () => {
        const updatedCartItems = produce(store.cartItems(), (draft) => {
          store.wishListItems().forEach((p) => {
            if (!draft.find((c) => c.product.id === p.id)) {
              draft.push({ product: p, quantity: 1 });
            }
          });
        });

        patchState(store, { cartItems: updatedCartItems, wishListItems: [] });
      },

      moveWishlist: (product: Product) => {
        const updatedCartItems = store.cartItems().filter((p) => p.product.id !== product.id);
        const updatedWishListItems = produce(store.wishListItems(), (draft) => {
          if (!draft.find((p) => p.id === product.id)) {
            draft.push(product);
          }
        });

        patchState(store, { wishListItems: updatedWishListItems, cartItems: updatedCartItems });
      },

      removeFromCart: (product: Product) => {
        patchState(store, {
          cartItems: store.cartItems().filter((c) => c.product.id !== product.id),
        });
      },

      proceedToCheckout: () => {
        matDialog.open(SignInDialog, {
          disableClose: true,
          data: {
            checkout: true,
          },
        });
      },

      placeOrder: async () => {
        patchState(store, { loading: true });

        const user = store.user();

        if (!user) {
          toaster.error('Please login before continuering placing order');
          patchState(store, { loading: false });
          return;
        }

        const order: Order = {
          id: crypto.randomUUID(),
          userId: user.id,
          total: Math.round(
            store.cartItems().reduce((acc, item) => acc + item.quantity * item.product.price, 0)
          ),
          items: store.cartItems(),
          paymentStatus: 'success',
        };

        await new Promise((resolve) => setTimeout(resolve, 2000));

        patchState(store, { loading: false, cartItems: [] });
        router.navigate(['order-success']);
      },

      signIn: ({ email, password, checkout, dialogId }: SigInParams) => {
        patchState(store, {
          user: {
            id: '1',
            email,
            name: 'John Doe',
            imageUrl: 'https://randomuser.me/api/portraits/men/1.jpg',
          },
        });

        matDialog.getDialogById(dialogId)?.close();

        if (checkout) {
          router.navigate(['/checkout']);
        }
      },

      signUp: ({ name, email, password, checkout, dialogId }: SignUpParams) => {
        patchState(store, {
          user: {
            id: '1',
            email,
            name: 'John Doe',
            imageUrl: 'https://randomuser.me/api/portraits/men/1.jpg',
          },
        });

        matDialog.getDialogById(dialogId)?.close();

        if (checkout) {
          router.navigate(['/checkout']);
        }
      },

      signOut: () => {
        patchState(store, {
          user: undefined,
        });
      },
    })
  )
);
