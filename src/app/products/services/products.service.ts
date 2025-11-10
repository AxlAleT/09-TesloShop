import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Product, ProductResponse } from '../interfaces/product.interface';
import { Observable, of, tap } from 'rxjs';
import { environment } from 'src/environments/environment';

const baseUrl = environment.baseURL;
interface Options {
  limit?: number;
  offset?: number;
  gender?: string;
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  private http = inject(HttpClient);
  private productsCache = new Map<string, ProductResponse>();
  private productCache = new Map<string, Product>();

  getProducts(options: Options): Observable<ProductResponse> {
    const { limit = 9, offset = 0, gender = '' } = options;

    const key = `${limit}-${offset}-${gender}`;
    if (this.productsCache.has(key)) {
      console.log('cache');
      return of(this.productsCache.get(key)!);
    }

    return this.http
      .get<ProductResponse>(`${baseUrl}/products`, {
        params: {
          limit: limit,
          offset: offset,
          gender: gender,
        },
      })
      .pipe(
        tap((resp) => this.productsCache.set(key, resp)),
        tap(() => console.log('servidor'))
      );
  }

  getPoduct(uuid: string): Observable<Product> {
    if (this.productCache.has(uuid)) {
      console.log('cache');
      return of(this.productCache.get(uuid)!);
    }

    return this.http.get<Product>(`${baseUrl}/products/${uuid}`).pipe(
      tap((product) => this.productCache.set(uuid, product)),
      tap(() => console.log('server'))
    );
  }
}
