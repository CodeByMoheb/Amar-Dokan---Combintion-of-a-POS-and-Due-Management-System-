import { Routes } from '@angular/router';
import { authGuard } from './auth.guard';

// FIX: Define application routes. The original file content was invalid.
// All components are lazy-loaded for performance, following Angular best practices.
export const APP_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/pages/landing/landing.component').then(m => m.LandingComponent),
    title: 'Welcome'
  },
  {
    path: 'auth',
    loadComponent: () => import('./components/layouts/auth-layout/auth-layout.component').then(m => m.AuthLayoutComponent),
    children: [
      { path: 'login', loadComponent: () => import('./components/pages/login/login.component').then(m => m.LoginComponent), title: 'Login' },
      { path: 'register', loadComponent: () => import('./components/pages/register/register.component').then(m => m.RegisterComponent), title: 'Register' },
      { path: 'forgot-password', loadComponent: () => import('./components/pages/forgot-password/forgot-password.component').then(m => m.ForgotPasswordComponent), title: 'Forgot Password' }
    ]
  },
  {
    path: 'super-admin',
    loadComponent: () => import('./components/layouts/super-admin-layout/super-admin-layout.component').then(m => m.SuperAdminLayoutComponent),
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'tenants', pathMatch: 'full' },
      { path: 'tenants', loadComponent: () => import('./components/pages/tenant-list/tenant-list.component').then(m => m.TenantListComponent), title: 'Tenants' }
    ]
  },
  {
    path: 'app',
    loadComponent: () => import('./components/layouts/business-owner-layout/business-owner-layout.component').then(m => m.BusinessOwnerLayoutComponent),
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', loadComponent: () => import('./components/pages/dashboard/dashboard.component').then(m => m.DashboardComponent), title: 'Dashboard' },
      { path: 'pos', loadComponent: () => import('./components/pages/pos/pos.component').then(m => m.PosComponent), title: 'POS' },
      {
        path: 'collection',
        children: [
            { path: '', loadComponent: () => import('./components/pages/baki-collection-list/baki-collection-list.component').then(m => m.BakiCollectionListComponent), title: 'Baki List' },
            { path: ':id', loadComponent: () => import('./components/pages/baki-collection-detail/baki-collection-detail.component').then(m => m.BakiCollectionDetailComponent), title: 'Baki Details' }
        ]
      },
      { path: 'customers', loadComponent: () => import('./components/pages/customer-list/customer-list.component').then(m => m.CustomerListComponent), title: 'Customers' },
      { path: 'products', loadComponent: () => import('./components/pages/product-list/product-list.component').then(m => m.ProductListComponent), title: 'Products' },
      { path: 'reports', loadComponent: () => import('./components/pages/reports/reports.component').then(m => m.ReportsComponent), title: 'Reports' },
    ]
  },
  // Redirect unknown routes to landing
  { path: '**', redirectTo: '', pathMatch: 'full' }
];