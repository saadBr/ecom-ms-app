import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { finalize } from 'rxjs';
import { Product, Products } from '../../services/products';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [DecimalPipe],
  templateUrl: './products.html',
  styleUrl: './products.scss',
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  loading = true;
  error = '';

  constructor(private service: Products, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loading = true;
    this.error = '';

    this.service.getProducts()
      .pipe(
        finalize(() => {
          this.loading = false;
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: (data) => {
          this.products = data;
          this.cdr.detectChanges(); 
        },
        error: (err) => {
          this.error = err?.message || 'Error';
          this.cdr.detectChanges(); 
        },
      });
  }
}