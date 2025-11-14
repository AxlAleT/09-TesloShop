import { Product } from '@/products/interfaces/product.interface';
import { Component, input } from '@angular/core';
import { ProductImagePipe } from '../../pipes/product-image.pipe';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-products-table',
  imports: [ProductImagePipe, RouterLink, CurrencyPipe],
  templateUrl: './products.table.html',
})
export class ProductsTable {
  products = input.required<Product[]>();
}
