import { Routes } from '@angular/router';
import { Home } from './pages/home/home'
import { Login } from './pages/login/login'
import { Dashboard } from './pages/dashboard/dashboard';
import { MainLayout } from './layouts/main-layout/main-layout'
import { authGuard } from './guards/auth-guard';
import { Users } from './pages/users/users';
import { UserDetail } from './pages/user-detail/user-detail';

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
        path: 'users/:id',
        component: UserDetail
      }
    ]
  }
];
