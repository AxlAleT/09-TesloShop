import { Routes } from '@angular/router';
import { AdminDashboardLayout } from './layouts/admin-dashboard.layout/admin-dashboard.layout';
import { ProductAdminPage } from './pages/product-admin.page/product-admin.page';
import { ProductsAdminPage } from './pages/products-admin.page/products-admin.page';
import { IsAdminGuard } from './guards/isAdmin.guard';

export const AdminRoutes: Routes = [
  {
    path: '',
    component: AdminDashboardLayout,
    children: [
      {
        path: 'products',
        component: ProductsAdminPage,
      },
      {
        path: 'product/:id',
        component: ProductAdminPage,
      },
      {
        path: '**',
        redirectTo: 'products',
      },
    ],
    canMatch: [IsAdminGuard],
  },
];

export default AdminRoutes;
