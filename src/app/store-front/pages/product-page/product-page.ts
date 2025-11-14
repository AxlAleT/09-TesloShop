import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '@products/services/products.service';
import { rxResource } from '@angular/core/rxjs-interop';
import { ProductCarousel } from '@/store-front/components/product-carousel/product-carousel';

@Component({
  selector: 'app-product-page',
  imports: [ProductCarousel],
  templateUrl: './product-page.html',
})
export class ProductPage {
  uuid = <string>inject(ActivatedRoute).snapshot.params['idSlug'];
  productService = inject(ProductService);

  productResource = rxResource({
    params: () => ({}),
    stream: () => {
      return this.productService.getProduct(this.uuid);
    },
  });
}
