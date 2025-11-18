import { Product } from '@/products/interfaces/product.interface';
import { Component, computed, inject, input, signal } from '@angular/core';
import { ProductCarousel } from '@/store-front/components/product-carousel/product-carousel';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormUtils } from '@/shared/utils/formUtils';
import { FormErrorLabel } from '@/shared/components/form-error-label/form-error-label';
import { ProductService } from '@/products/services/products.service';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-product-details',
  imports: [ProductCarousel, ReactiveFormsModule, FormErrorLabel],
  templateUrl: './product-details.html',
})
export class ProductDetails {
  product = input.required<Product>();
  formUtils = FormUtils;
  fb = inject(FormBuilder);
  productService = inject(ProductService);
  router = inject(Router);
  wasSaved = signal(false);
  imageUrls = signal<string[]>([]);
  selectedFiles = signal<FileList | null>(null); // changed: store FileList directly

  bothImagesURLS = computed(() => {
    return [...this.product().images, ...this.imageUrls()];
  });

  productForm = this.fb.group({
    title: ['', Validators.required],
    description: ['', Validators.required],
    slug: ['', [Validators.required, Validators.pattern(this.formUtils.slugPattern)]],
    price: [0, [Validators.required, Validators.min(0)]],
    stock: [0, [Validators.required, Validators.min(0)]],
    sizes: [['']],
    images: [[]],
    tags: [''],
    gender: ['men', [Validators.required, Validators.pattern(/men|women|kids|unisex/)]],
  });

  sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

  setFormValue(formLike: Partial<Product>) {
    this.productForm.patchValue(formLike as any);
    this.productForm.patchValue({ tags: formLike.tags?.join(',') });
  }

  ngOnInit() {
    this.setFormValue(this.product());
  }

  async onSubmit() {
    const isValid = this.productForm.valid;
    this.productForm.markAllAsTouched();
    if (!isValid) return;

    const formValue = this.productForm.value;
    const productLike: Partial<Product> = {
      ...(formValue as any),
      tags:
        formValue.tags
          ?.toLowerCase()
          .split(',')
          .map((tag) => tag.trim()) ?? [],
    };

    const filesList = this.selectedFiles() ?? new DataTransfer().files;
    if (this.product().id === 'new') {
      this.productService.createProduct(productLike, filesList).subscribe((product) => {
        this.router.navigate(['/admin/product', product.id]);
      });
    } else {
      await firstValueFrom(
        this.productService.updateProduct(this.product().id, productLike, filesList)
      );
    }

    this.wasSaved.set(true);
    setTimeout(() => {
      this.wasSaved.set(false);
    }, 3000);
  }

  onSizeClicked(size: string) {
    const currentSizes = this.productForm.value.sizes ?? [];

    if (currentSizes.includes(size)) {
      currentSizes.splice(currentSizes.indexOf(size), 1);
    } else {
      currentSizes.push(size);
    }

    this.productForm.patchValue({ sizes: currentSizes });
  }

  onFilesChanged($event: Event) {
    const files = ($event.target as HTMLInputElement).files;
    this.selectedFiles.set(files); // store FileList
    this.imageUrls.set(Array.from(files ?? []).map((f) => URL.createObjectURL(f))); // previews
  }
}
