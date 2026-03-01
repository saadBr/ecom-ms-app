import { ChangeDetectorRef, Component } from '@angular/core';
import { Bill, Billing } from '../../services/billing';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DatePipe, DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-bill-details',
  imports: [DecimalPipe, DatePipe, RouterLink],
  templateUrl: './bill-details.html',
  styleUrl: './bill-details.scss',
})
export class BillDetailsComponent {
  bill?: Bill;
  loading = true;
  error = '';

  constructor(private route: ActivatedRoute, private service: Billing, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!id) {
      this.error = 'Invalid bill id';
      this.loading = false;
      this.cdr.detectChanges();
      return;
    }

    this.service.getBillDetails(id).subscribe({
      next: (data) => {
        this.bill = data;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.error = err?.message || 'Error';
        this.loading = false;
        this.cdr.detectChanges();
      },
    });
  }

  lineTotal(it: any): number {
    return (it?.price ?? 0) * (it?.quantity ?? 0);
  }

  total(): number {
    return (this.bill?.productItems ?? []).reduce(
      (sum, it: any) => sum + this.lineTotal(it),
      0
    );
  }
}
