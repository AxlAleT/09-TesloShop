import { Component, inject, signal } from '@angular/core';
import { ProductsTable } from '@/products/components/products.table/products.table';
import { rxResource } from '@angular/core/rxjs-interop';
import { ProductService } from '@/products/services/products.service';
import { PaginationService } from '@/shared/components/pagination/pagination.service';
import { Pagination } from '@/shared/components/pagination/pagination';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-products-admin.page',
  imports: [ProductsTable, Pagination, RouterLink],
  templateUrl: './products-admin.page.html',
})
export class ProductsAdminPage {
  productService = inject(ProductService);
  paginationService = inject(PaginationService);
  pageSize = signal(10);

  productResource = rxResource({
    params: () => ({
      offset: this.pageSize() * (this.paginationService.currentPage() - 1),
      limit: this.pageSize(),
    }),
    stream: ({ params }) => {
      return this.productService.getProducts(params);
    },
  });
}
