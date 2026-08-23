import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../../services/product';
import { ProductsInterfaces } from '../../../interfaces/products.interfaces';

@Component({
  selector: 'app-products-detail',
  imports: [],
  templateUrl: './products-detail.html',
  styleUrl: './products-detail.css',
})
export class ProductsDetail {
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);

  productId = '';
  product = signal<ProductsInterfaces | null>(null);
  loading = signal(true);
  error = signal<string | null>(null);

  constructor(){
    this.loading.set(true);
    const id = Number(
      this.route.snapshot.paramMap.get('id')
    );

    this.productService.getProduct(id).subscribe({
      next: (response) => {
        this.product.set(response);
        this.loading.set(false);

      },
      error: (error) => {
        this.error.set('Error al encontrar producto')
        this.loading.set(false);
      }
    })
  }

}
