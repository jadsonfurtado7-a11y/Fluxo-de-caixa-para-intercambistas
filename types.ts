
export interface Transaction {
  id: string;
  day: string;
  description: string;
  source?: string;
  amount: number;
}

export enum TransactionType {
  INCOME = 'INCOME',
  EXPENSE = 'EXPENSE'
}

export interface SummaryData {
  totalIncome: number;
  totalExpense: number;
  balance: number;
  percentage: number;
}
