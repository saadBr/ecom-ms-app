import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';

export interface Customer {
  id: number;
  name: string;
  email: string;
}

@Injectable({
  providedIn: 'root',
})
export class Customers {
  private base = '/gw/CUSTOMER-SERVICE';

  constructor(private http: HttpClient) {}

  getCustomers(): Observable<Customer[]> {
    return this.http.get<any>(`${this.base}/customers`).pipe(
      map(res => (res?._embedded?.customers ?? []).map((c: any) => ({
        id: this.extractId(c?._links?.self?.href),
        name: c.name,
        email: c.email,
      })))
    );
  }
  private extractId(href?: string): number {
    if (!href) return 0;
    const last = href.split('/').pop();
    return Number(last);
  }
  getCustomer(id: number): Observable<Customer> {
    return this.http.get<Customer>(`${this.base}/customers/${id}`);
  }
}
