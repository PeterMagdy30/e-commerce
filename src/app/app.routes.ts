import { ProductDetails } from './features/product-details/product-details';
import { Routes } from '@angular/router';

export const routes: Routes = [
  
  {
    path: '',
    loadComponent: () =>
      import('./features/home/home').then(m => m.Home),
    title: 'home page'
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/login/login').then(m => m.Login),
    title: 'login page'
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./features/register/register').then(m => m.Register),
    title: 'register page'
  },
  {
    path: 'home',
    loadComponent: () =>
      import('./features/home/home').then(m => m.Home),
    title: 'home page'
  },
  {
    path: 'shop',
    loadComponent: () =>
      import('./features/shop/shop').then(m => m.Shop),
    title: 'shop page'
  },
  {
    path: 'categoreis',
    loadComponent: () =>
      import('./features/categories/categories').then(m => m.Categories),
    title: 'categories page'
  },
  {
    path: 'wishlist',
    loadComponent: () =>
      import('./features/wishlist/wishlist').then(m => m.Wishlist),
    title: 'wishlist page'
  },
  {
    path: 'cart',
    loadComponent: () =>
      import('./features/cart/cart').then(m => m.Cart),
    title: 'cart page'
  },
  {
    path: 'checkout',
    loadComponent: () =>
      import('./features/checkout/checkout').then(m => m.Checkout),
    title: 'checkout page'
  },
  {
    path: 'profile',
    loadComponent: () =>
      import('./features/profile/profile').then(m => m.Profile),
    title: 'profile page'
  },
  {
    path: 'brands',
    loadComponent: () =>
      import('./features/brands/brands').then(m => m.Brands),
    title: 'brands page'
  },
  {
    path: 'details/:id',
    loadComponent: () =>
      import('./features/product-details/product-details').then(m => m.ProductDetails),
    title: 'product details'
  },
  {
    path: '**',
    loadComponent: () =>
      import('./features/notfounde/notfounde').then(m => m.Notfounde),
    title: 'notfound page'
  }
];