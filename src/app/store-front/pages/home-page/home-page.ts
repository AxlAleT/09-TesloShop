import { Component, inject } from '@angular/core';
import { StoreFrontProductCard } from '../../components/store-front-productCard/store-front-productCard';
import { ProductService } from '@/products/services/products.service';
import { rxResource } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';

@Component({
  selector: 'app-home-page',
  imports: [StoreFrontProductCard],
  templateUrl: './home-page.html',
})
export class HomePage {
  productService = inject(ProductService);

  productResource = rxResource({
    params: () => ({}),
    stream: ({ params }) => {
      return this.productService
        .getProducts({ limit: 5, gender: 'women' })
        .pipe(map((r) => r.products));
    },
  });
}
