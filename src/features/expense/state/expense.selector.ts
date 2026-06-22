import { atom } from "jotai";
import { expensesAtom } from "./expense.atom";

/* TOTAL */
export const totalExpenseAtom = atom((get) => {
  return get(expensesAtom).reduce((sum, item) => sum + item.amount, 0);
});

export const expenseCountAtom = atom((get) => {
  return get(expensesAtom).length;
});

export const recentExpensesAtom = atom((get) => {
  return get(expensesAtom).slice(0, 5);
});
