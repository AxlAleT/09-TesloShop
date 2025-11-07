import { ProductService } from '@/products/services/products.service';
import { Component, inject } from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { StoreFrontProductCard } from '@/store-front/components/store-front-productCard/store-front-productCard';

@Component({
  selector: 'app-gender-page',
  imports: [StoreFrontProductCard],
  templateUrl: './gender-page.html',
})
export class GenderPage {
  route = inject(ActivatedRoute);
  gender = toSignal(this.route.params.pipe(map(({ gender }) => gender)));

  productService = inject(ProductService);

  productResource = rxResource({
    params: () => ({ limit: 10, gender: this.gender() }),
    stream: ({ params }) => {
      return this.productService.getProducts(params).pipe(map((r) => r.products));
    },
  });
}
