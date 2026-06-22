import { atom } from "jotai";
import { Expense } from "../domain/expense.types";

export const expensesAtom = atom<Expense[]>([]);
