import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Accounts } from './accounts/accounts';
import { Transfer } from './transfer/transfer';

// BASELINE FLAW: no `title` on any route, so the page title never changes.
export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  { path: 'login', component: Login },
  { path: 'accounts', component: Accounts },
  { path: 'transfer', component: Transfer },
];
