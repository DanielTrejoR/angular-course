import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../../services/product';

@Component({
  selector: 'app-products-create',
  imports: [ReactiveFormsModule],
  templateUrl: './products-create.html',
  styleUrl: './products-create.css',
})
export class ProductsCreate {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private productService = inject(ProductService);
  private fb = inject(FormBuilder);

  loading = signal(false);
  errorMessage = signal('');

  productForm = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    sku: ['', [Validators.required]],
    description: ['', []],
    price: [0, [Validators.required, Validators.min(0)]],
    stock: [0, [Validators.required]],
    active: [true, [Validators.required]],
  });

  createProduct() {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    this.loading.set(true);

    this.productService.createProduct(
      this.productForm.getRawValue()
    ).subscribe({
      next: (product) => {
        this.loading.set(false);
        this.router.navigate(['/products'])

      },
      error: (error) => {
        console.error(error);
        this.loading.set(false);
      }
    });
  }
}
