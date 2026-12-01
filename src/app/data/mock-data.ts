// All data is fictional. No real people, accounts, or employers.
export interface Account { id: string; name: string; balance: number; }
export interface Transaction { id: number; date: string; description: string; amount: number; }

export const ACCOUNTS: Account[] = [
  { id: 'chk', name: 'Everyday Checking', balance: 4210.55 },
  { id: 'sav', name: 'Rainy Day Savings', balance: 12800.0 },
];

export const TRANSACTIONS: Transaction[] = [
  { id: 1, date: '2026-11-02', description: 'Grocery Market', amount: -82.14 },
  { id: 2, date: '2026-11-03', description: 'Payroll Deposit', amount: 2450.0 },
  { id: 3, date: '2026-11-05', description: 'Electric Utility', amount: -96.4 },
  { id: 4, date: '2026-11-08', description: 'Coffee Shop', amount: -5.75 },
  { id: 5, date: '2026-11-11', description: 'Transfer to Savings', amount: -300.0 },
];
