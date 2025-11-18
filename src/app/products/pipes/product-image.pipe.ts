import { Pipe, PipeTransform } from '@angular/core';
import { environment } from 'src/environments/environment';

const base_Url = environment.baseURL;
const DEFAULT_IMAGE = './assets/images/default.webp';
@Pipe({
  name: 'productImage',
})
export class ProductImagePipe implements PipeTransform {
  transform(value: null | string | string[] | null | undefined): string {
    if (value === null) {
      return DEFAULT_IMAGE;
    }

    if (!value) return DEFAULT_IMAGE;

    const image = Array.isArray(value) ? value[0] : value;

    if (!image) return DEFAULT_IMAGE;

    if (image.slice(0, 5) === 'blob:') {
      return image;
    }

    return `${base_Url}/files/product/${image}`;
  }
}
