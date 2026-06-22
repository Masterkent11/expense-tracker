export type ExpenseCategory = "food" | "feeds" | "grocery" | "bills";

export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: ExpenseCategory;
  createdAt: string;
}
