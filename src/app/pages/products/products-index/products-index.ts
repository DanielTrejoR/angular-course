import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../../services/product';
import { ProductsInterfaces } from '../../../interfaces/products.interfaces';

@Component({
  selector: 'app-products-index',
  imports: [RouterLink, ],
  templateUrl: './products-index.html',
  styleUrl: './products-index.css',
})
export class ProductsIndex {
  private productService = inject(ProductService)
  products = signal<ProductsInterfaces[]>([]);

  constructor() {
    this.productService.getProducts().subscribe({
      next: (products) => {
        console.log(products)
        this.products.set(products);
      },
      error: (err) => {
        console.error(err)
      },
    })
  }

  deleteProduct(id: number){
    const confirmado = confirm(
      '¿Estás seguro de eliminar este usuario?'
    );

    if (!confirmado) {
      return;
    }

    this.productService.deleteProduct(id).subscribe({
      next: () => {
        this.products.update(products =>
          products.filter(user => user.id !== id)
        );
      },

      error: (error) => {
        console.error(
          'Error al eliminar usuario:',
          error
        );
      }
    });
  }
}
