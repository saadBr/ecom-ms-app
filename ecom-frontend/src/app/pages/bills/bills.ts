import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Bill, Billing } from '../../services/billing';
import { RouterModule } from '@angular/router';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-bills',
  imports: [RouterModule, DatePipe],
  templateUrl: './bills.html',
  styleUrl: './bills.scss',
})
export class BillsComponent implements OnInit{
  bills: Bill[] = [];
  loading = true;
  error = '';

  constructor(private service: Billing, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.service.getBills().subscribe({
      next: data => { this.bills = data; this.loading = false; this.cdr.detectChanges(); },
      error: err => { this.error = err?.message || 'Error'; this.loading = false; this.cdr.detectChanges();  }
    });
  }
}
