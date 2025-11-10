import { ProductService } from '@/products/services/products.service';
import { Component, inject, signal } from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { StoreFrontProductCard } from '@/store-front/components/store-front-productCard/store-front-productCard';
import { Pagination } from '@/shared/components/pagination/pagination';
import { PaginationService } from '@/shared/components/pagination/pagination.service';

@Component({
  selector: 'app-gender-page',
  imports: [StoreFrontProductCard, Pagination],
  templateUrl: './gender-page.html',
})
export class GenderPage {
  route = inject(ActivatedRoute);
  gender = toSignal(this.route.params.pipe(map(({ gender }) => gender)));

  pageSize = signal(10);
  productService = inject(ProductService);
  paginationService = inject(PaginationService);

  productResource = rxResource({
    params: () => ({
      offset: this.pageSize() * (this.paginationService.currentPage() - 1),
      limit: this.pageSize(),
      gender: this.gender(),
    }),
    stream: ({ params }) => {
      return this.productService.getProducts(params);
    },
  });
}
