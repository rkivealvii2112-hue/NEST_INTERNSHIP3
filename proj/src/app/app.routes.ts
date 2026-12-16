import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./home/home').then((m) => m.Home),
    },
    {   
        path: 'about',
        loadComponent: () => import('./about/about').then((m) => m.About),
    },
    {
        path: 'product',
        loadComponent: () => import('./product/product').then((m) => m.Product),
    },
    {
        path: 'contact',
        loadComponent: () => import('./contact/contact').then((m) => m.Contact),
    }
];
