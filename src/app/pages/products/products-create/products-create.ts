import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductService } from '../../../services/product';

@Component({
  selector: 'app-products-create',
  imports: [ReactiveFormsModule],
  templateUrl: './products-create.html',
  styleUrl: './products-create.css',
})
export class ProductsCreate {
  private router = inject(Router);
  private productService = inject(ProductService);
  private fb = inject(FormBuilder);

  loading = signal(false);
  errorMessage = signal('');

  productForm = this.fb.nonNullable.group({
    name: ['', [Validators.required], Validators.minLength(3)],
    sku: ['', [Validators.required]],
    description: ['', []],
    price: [0, [Validators.required, Validators.min(0)]],
    stock: [0, [Validators.required], Validators.min(0)],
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
        if (error.status === 422) {

          const errors = error.error.errors;

          if (errors?.sku) {
            this.productForm.controls.sku.setErrors({
              server: errors.sku[0]
            });
          }
        }
        this.loading.set(false);
      }
    });
  }
}
