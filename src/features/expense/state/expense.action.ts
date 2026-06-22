import { atom } from "jotai";
import { Expense } from "../domain/expense.types";
import { expensesAtom } from "./expense.atom";

/* ADD */
export const addExpenseAtom = atom(null, (get, set, newExpense: Expense) => {
  set(expensesAtom, [newExpense, ...get(expensesAtom)]);
});

/* UPDATE */
export const updateExpenseAtom = atom(
  null,
  (get, set, updateExpense: Expense) => {
    set(
      expensesAtom,
      get(expensesAtom).map((expense) =>
        expense.id === updateExpense.id ? updateExpense : expense,
      ),
    );
  },
);

/* DELETE */
export const deleteExpenseAtom = atom(null, (get, set, id: string) => {
  set(
    expensesAtom,
    get(expensesAtom).filter((expense) => expense.id !== id),
  );
});
