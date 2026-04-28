import { Routes } from '@angular/router';
import { Customer } from './features/customer/customer';
import { Account } from './features/account/account';
import { Movement } from './features/movement/movement';
import { Report } from './features/report/report';

export const routes: Routes = [
  { path: 'clientes', component: Customer },
  { path: 'cuentas', component: Account },
  { path: 'movimientos', component: Movement },
  { path: 'reportes', component: Report },
  { path: '', redirectTo: 'clientes', pathMatch: 'full' },
  { path: '**', redirectTo: 'clientes' }
];
