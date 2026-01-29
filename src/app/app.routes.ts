import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Productcard } from './productcard/productcard';
import { Notfound } from './notfound/notfound';
import { Productdetail } from './productdetail/productdetail';
import { Cartcard } from './cartcard/cartcard';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'products', component: Productcard },
  { path: 'products/:id', component: Productdetail },
  { path: 'cart', component: Cartcard },
  { path: '**', component: Notfound },
];
