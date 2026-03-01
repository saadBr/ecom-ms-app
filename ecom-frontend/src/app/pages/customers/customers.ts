import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Customer, Customers } from '../../services/customers';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-customers',
  imports: [CommonModule],
  templateUrl: './customers.html',
  styleUrl: './customers.scss',
})
export class CustomersComponent implements OnInit {
  customers: Customer[] = [];
  loading = true;
  error = '';

  constructor(private service: Customers, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.service.getCustomers().subscribe({
      next: data => { this.customers = data; this.loading = false; this.cdr.detectChanges();},
      error: err => { this.error = err?.message || 'Error'; this.loading = false; this.cdr.detectChanges(); }
    });
  }
}
