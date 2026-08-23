import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../environments/environment';
import { ProductsInterfaces } from '../interfaces/products.interfaces';
import { UpdateProductsInterfaces } from '../interfaces/update-products.interfaces';
import { CreateProductsInterfaces } from '../interfaces/create-products.interfaces';

@Service()
export class ProductService {
  private http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/products`;

  getProducts() {
    return this.http.get<ProductsInterfaces[]>(
      this.apiUrl
    );
  }

  getProduct(id: Number){
    return this.http.get<ProductsInterfaces>(
      `${this.apiUrl}/${id}`
    );
  }

  createProduct(product: CreateProductsInterfaces){
    return this.http.post<ProductsInterfaces>(
      this.apiUrl,
      product
    )
  }

  updateProduct(
      id: number,
      product: UpdateProductsInterfaces
    ){
    return this.http.put<ProductsInterfaces>(
      `${this.apiUrl}/${id}`,
        product
    )
  }

  deleteProduct(id: number){
    return this.http.delete<void>(
      `${this.apiUrl}/${id}`
    );
  }
}
