import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';

export interface Bill {
  id: number;
  billingDate: string;
  customerId: number;
  customer?: any;
  productItems?: any[];
}

@Injectable({
  providedIn: 'root',
})
export class Billing {
  private base = '/gw/BILLING-SERVICE';

  constructor(private http: HttpClient) {}

  getBills(): Observable<Bill[]> {
    return this.http.get<any>(`${this.base}/bills`).pipe(
      map(res => (res?._embedded?.bills ?? []).map((b: any) => ({
        ...b,
        id: b?.id ?? this.extractId(b?._links?.self?.href)
      })))
    );
  }

  private extractId(href?: string): number {
    if (!href) return 0;
    return Number(href.split('/').pop());
  }

  getBillDetails(id: number): Observable<Bill> {
    return this.http.get<Bill>(`${this.base}/api/bills/${id}`);
  }

}
