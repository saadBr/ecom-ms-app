import { Routes } from '@angular/router';
import { CustomersComponent } from './pages/customers/customers';
import { ProductsComponent } from './pages/products/products';
import { BillsComponent } from './pages/bills/bills';
import { BillDetailsComponent } from './pages/bill-details/bill-details';

export const routes: Routes = [
    { path: 'customers', component: CustomersComponent },
    { path: 'products', component: ProductsComponent },
    { path: 'bills', component: BillsComponent },
    { path: 'bills/:id', component: BillDetailsComponent },
    { path: '', redirectTo: 'customers', pathMatch: 'full' },
];
