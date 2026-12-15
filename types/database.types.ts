export type Expense = {
  id: string;
  amount_cents: number;
  spent_on: string;
  note: string | null;
  categories: { name: string; color: string };
  category_id: string;
};
