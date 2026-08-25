import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../../services/product';
import { ProductsInterfaces } from '../../../interfaces/products.interfaces';

@Component({
  selector: 'app-products-index',
  imports: [RouterLink],
  templateUrl: './products-index.html',
  styleUrl: './products-index.css',
})
export class ProductsIndex {
  private productService = inject(ProductService);
  products = signal<ProductsInterfaces[]>([]);
  loading = signal(true);
  constructor() {
    this.productService.getProducts().subscribe({
      next: (products) => {
        this.products.set(products);
        this.loading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.loading.set(false);
      },
    })
  }

  deleteProduct(id: number){
    const confirmado = confirm(
      '¿Estás seguro de eliminar este Producto?'
    );

    if (!confirmado) {
      return;
    }

    this.productService.deleteProduct(id).subscribe({
      next: () => {
        this.products.update(products =>
          products.filter(product => product.id !== id)
        );
      },

      error: (error) => {
        console.error('Error al cargar productos:', error);
      }
    });
  }
}
