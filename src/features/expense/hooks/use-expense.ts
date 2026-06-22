import { useAtomValue, useSetAtom } from "jotai";
import {
    addExpenseAtom,
    deleteExpenseAtom,
    updateExpenseAtom,
} from "../state/expense.action";
import { expensesAtom } from "../state/expense.atom";
import { totalExpenseAtom } from "../state/expense.selector";

export const useExpense = () => {
  const expenses = useAtomValue(expensesAtom);
  const total = useAtomValue(totalExpenseAtom);

  const addExpense = useSetAtom(addExpenseAtom);
  const deleteExpense = useSetAtom(deleteExpenseAtom);
  const updateExpense = useSetAtom(updateExpenseAtom);

  return {
    expenses,
    total,
    addExpense,
    deleteExpense,
    updateExpense,
  };
};
