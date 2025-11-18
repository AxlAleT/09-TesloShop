import {
  AfterViewInit,
  Component,
  ElementRef,
  input,
  viewChild,
  OnDestroy,
  effect,
} from '@angular/core';
import Swiper from 'swiper';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Navigation, Pagination } from 'swiper/modules';
import { ProductImagePipe } from '../../../products/pipes/product-image.pipe';

@Component({
  selector: 'app-product-carousel',
  imports: [ProductImagePipe],
  templateUrl: './product-carousel.html',
  styles: `
    :host {
      display:block;
      width:100%;
      max-width:700px;
    }
    .swiper {
      width:100%;
      height:500px;
      overflow:hidden;
    }
    .swiper-slide img {
      width:100%;
      height:100%;
      object-fit:cover;
    }
  `,
})
export class ProductCarousel implements AfterViewInit, OnDestroy {
  images = input.required<string[]>();
  swiperDiv = viewChild.required<ElementRef>('swiperDiv');
  private instance?: Swiper;

  private updateEffect = effect(() => {
    this.images(); // track signal
    if (!this.instance) return;
    queueMicrotask(() => {
      this.instance?.update();
    });
  });

  ngAfterViewInit(): void {
    if (this.instance) return; // guard
    const element = this.swiperDiv().nativeElement;
    if (!element) return;

    this.instance = new Swiper(element, {
      modules: [Navigation, Pagination],
      direction: 'horizontal',
      loop: true,
      slidesPerView: 1,
      observer: true,
      observeParents: true,
      pagination: { el: '.swiper-pagination', clickable: true },
      navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
    });

    console.log(this.images());
  }

  ngOnDestroy(): void {
    this.instance?.destroy(true, true);
    this.instance = undefined;
  }
}
