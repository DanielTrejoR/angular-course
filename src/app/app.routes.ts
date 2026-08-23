import { Routes } from '@angular/router';
import { Home } from './pages/home/home'
import { Login } from './pages/login/login'
import { Dashboard } from './pages/dashboard/dashboard';
import { MainLayout } from './layouts/main-layout/main-layout'
import { authGuard } from './guards/auth-guard';
import { Users } from './pages/users/users';
import { UserDetail } from './pages/user-detail/user-detail';
import { UserCreate } from './pages/user-create/user-create';
import { UserEdit } from './pages/user-edit/user-edit';
import { ProductsIndex } from './pages/products/products-index/products-index';
import { ProductsDetail } from './pages/products/products-detail/products-detail';
import { ProductsEdit } from './pages/products/products-edit/products-edit';
import { ProductsCreate } from './pages/products/products-create/products-create';

export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  {
    path: 'login',
    component: Login
  },
  {
    path: '',
    component: MainLayout,
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        component: Dashboard,
      },
      {
        path: 'users',
        component: Users
      },
      {
        path: 'users/create',
        component: UserCreate
      },
      {
        path: 'users/:id/edit',
        component: UserEdit
      },
      {
        path: 'users/:id',
        component: UserDetail
      },
      {
        path: 'products',
        component: ProductsIndex
      },
      {
        path: 'products/create',
        component: ProductsCreate
      },
      {
        path: 'products/:id/edit',
        component: ProductsEdit
      },
      {
        path: 'products/:id',
        component: ProductsDetail
      }
    ]
  }
];
