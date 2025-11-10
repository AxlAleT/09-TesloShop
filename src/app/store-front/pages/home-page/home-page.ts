import { Component, inject, signal } from '@angular/core';
import { StoreFrontProductCard } from '../../components/store-front-productCard/store-front-productCard';
import { ProductService } from '@/products/services/products.service';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { Pagination } from '@/shared/components/pagination/pagination';
import { PaginationService } from '@/shared/components/pagination/pagination.service';

@Component({
  selector: 'app-home-page',
  imports: [StoreFrontProductCard, Pagination],
  templateUrl: './home-page.html',
})
export class HomePage {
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
