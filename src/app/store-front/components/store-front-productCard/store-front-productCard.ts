import { Product } from '@/products/interfaces/product.interface';
import { SlicePipe } from '@angular/common';
import { Component, effect, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { environment } from 'src/environments/environment';
import { ProductImagePipe } from '@products/pipes/product-image.pipe';

const base_Url = environment.baseURL;

@Component({
  selector: 'store-front-product-card',
  imports: [RouterLink, SlicePipe, ProductImagePipe],
  templateUrl: './store-front-productCard.html',
})
export class StoreFrontProductCard {
  product = input.required<Product>();
}
