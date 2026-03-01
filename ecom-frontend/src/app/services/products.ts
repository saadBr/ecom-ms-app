import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';

export interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

@Injectable({
  providedIn: 'root',
})
export class Products {
  private base = '/gw/INVENTORY-SERVICE';

  constructor(private http: HttpClient) {}

  getProducts(): Observable<Product[]> {
    return this.http.get<any>(`${this.base}/products`).pipe(
      map(res => (res?._embedded?.products ?? []).map((p: any) => ({
        id: p?.id ?? this.extractId(p?._links?.self?.href),
        name: p.name,
        price: p.price,
        quantity: p.quantity
      })))
    );
  }

  private extractId(href?: string): number {
    if (!href) return 0;
    return Number(href.split('/').pop());
  }
}
