"use client";

import { useActionState } from "react";
import { createExpense } from "./actions";
import Button from "@/components/ui/button";

type Props = { categories: { id: string; name: string }[] };

export default function ExpenseForm({ categories }: Props) {
  const [state, formAction, isPending] = useActionState(
    createExpense,
    undefined,
  );

  return (
    <form
      className="my-4 flex flex-col gap-4 rounded border border-zinc-800 bg-zinc-900 p-4"
      action={formAction}
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <label className="flex flex-1 flex-col gap-1 text-sm text-zinc-400">
          Amount
          <input
            className="rounded bg-zinc-950 px-3 py-2"
            type="text"
            required
            inputMode="decimal"
            name="amount"
            pattern="\d+([.,]\d{1,2})?"
            title="Use up to 2 decimals, like 12.50"
            placeholder="12.50"
          />
        </label>
        <label className="flex flex-1 flex-col gap-1 text-sm text-zinc-400">
          Spent on
          <input
            className="rounded bg-zinc-950 px-3 py-2"
            type="date"
            required
            name="spentOn"
          />
        </label>
        <label className="flex flex-1 flex-col gap-1 text-sm text-zinc-400">
          Category
          <select
            className="rounded bg-zinc-950 px-3 py-2"
            required
            name="categoryId"
          >
            <option value="">Select a category</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="flex flex-col gap-1 text-sm text-zinc-400">
        Note
        <input
          className="rounded bg-zinc-950 px-3 py-2"
          type="text"
          maxLength={200}
          name="note"
        />
      </label>
      <Button
        className="bg-emerald-600 text-white hover:bg-emerald-500 sm:self-end"
        disabled={isPending}
      >
        {isPending ? "Adding..." : "Add expense"}
      </Button>
      {state?.error && (
        <p role="alert" className="text-sm text-red-400">
          {state.error}
        </p>
      )}
    </form>
  );
}
