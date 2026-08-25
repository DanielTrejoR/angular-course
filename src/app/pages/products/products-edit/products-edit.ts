import { Component, inject, signal } from '@angular/core';
import { ProductService } from '../../../services/product';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-products-edit',
  imports: [ReactiveFormsModule],
  templateUrl: './products-edit.html',
  styleUrl: './products-edit.css',
})
export class ProductsEdit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private productService = inject(ProductService);
  private fb = inject(FormBuilder);

  loading = signal(false);
  errorMessage = signal('');

  productForm = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    sku: ['', [Validators.required]],
    description: [''],
    price: [0, [Validators.required, Validators.min(0)]],
    stock: [0, [Validators.required]],
    active: [true, [Validators.required]],
  });
  private productId!: number;

  constructor(){
    this.productId = Number(
      this.route.snapshot.paramMap.get('id')
    );

    this.productService.getProduct(this.productId).subscribe({
      next: (product) => {
        this.productForm.patchValue({
          name: product.name,
          description: product.description ?? '',
          sku: product.sku,
          price: product.price,
          stock: product.stock,
          active: product.active
        });
      },
      error: (error) => {
        console.error(error);
      }
    })

  }

  updateProduct(){
    if(this.productForm.invalid){
      this.productForm.markAllAsTouched();
      return;
    }

    this.loading.set(true)
    this.errorMessage.set('');

    this.productService.updateProduct(
      this.productId,
      this.productForm.getRawValue()
    ).subscribe({
      next: (product) => {
        this.loading.set(false);
        this.router.navigate(['/products'])
      },
      error: (error) => {
        console.error(error);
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
    })
  }
}
