import { Pipe, PipeTransform } from '@angular/core';
import { environment } from 'src/environments/environment';

const base_Url = environment.baseURL;
const DEFAULT_IMAGE = 'public/assets/images/default.png';

@Pipe({
  name: 'productImage',
})
export class ProductImagePipe implements PipeTransform {
  transform(value: string | string[] | null | undefined): string {
    if (!value) return DEFAULT_IMAGE;

    const image = Array.isArray(value) ? value[0] : value;

    if (!image) return DEFAULT_IMAGE;

    return `${base_Url}/files/product/${image}`;
  }
}
