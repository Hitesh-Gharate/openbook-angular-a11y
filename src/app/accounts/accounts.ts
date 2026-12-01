import { Component, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ACCOUNTS, TRANSACTIONS, Transaction } from '../data/mock-data';

@Component({
  selector: 'app-accounts',
  imports: [CurrencyPipe],
  templateUrl: './accounts.html',
})
export class Accounts {
  accounts = ACCOUNTS;
  rows = signal<Transaction[]>([...TRANSACTIONS]);
  private asc = true;

  sortByAmount() {
    this.asc = !this.asc;
    const dir = this.asc ? 1 : -1;
    this.rows.update((r) => [...r].sort((a, b) => (a.amount - b.amount) * dir));
  }
}
