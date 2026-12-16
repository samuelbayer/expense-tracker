"use client";

import { useState } from "react";
import { updateExpense } from "./actions";
import Button from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { expenseSchema } from "@/lib/validations/expense";
import Input from "@/components/ui/input";
import Field from "@/components/ui/field";
import Select from "@/components/ui/select";

type Props = {
  expenseId: string;
  amount: string; // ya convertido con centsToInput
  spentOn: string;
  categoryId: string;
  note: string;
  categories: { id: string; name: string }[]; // para el <select>
};

export default function EditExpenseButton({
  expenseId,
  amount,
  spentOn,
  categoryId,
  note,
  categories,
}: Props) {
  const {
    register,
    handleSubmit,
    getValues,
    setError,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({ resolver: zodResolver(expenseSchema), defaultValues: { amount, spentOn, categoryId, note } });

  async function onSubmit() {
    const result = await updateExpense(expenseId, getValues())
    if (result?.error) {
      setError('root', { message: result.error })
      return
    }
    setIsVisible(false)
  }

  const [isVisible, setIsVisible] = useState(false);

  return (
    <>
      <Button
        className="border border-zinc-700 hover:bg-zinc-800"
        disabled={isSubmitting}
        type="button"
        onClick={() => {
          setIsVisible(!isVisible);
        }}
      >
        Edit
      </Button>
      {isVisible && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <form
            className="relative flex w-full max-w-lg flex-col gap-4 rounded border border-zinc-800 bg-zinc-900 p-4 pt-10"
            onSubmit={handleSubmit(onSubmit)}
            noValidate
          >
            <Button
              className="absolute top-2 right-2 h-8 w-8 p-0 text-zinc-400 hover:text-zinc-100"
              type="button"
              aria-label="Close"
              onClick={() => { setIsVisible(false); reset() }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18 18 6M6 6l12 12"
                />
              </svg>
            </Button>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <Field label="Amount" error={errors.amount?.message}>
                <Input
                  type="text"
                  required
                  inputMode="decimal"
                  placeholder="12.50"
                  {...register('amount')}
                />
              </Field>
              <Field label="Spent on" error={errors.spentOn?.message}>
                <Input
                  type="date"
                  required
                  {...register('spentOn')}
                />
              </Field>
              <Field label="Category" error={errors.categoryId?.message}>
                <Select
                  required
                  {...register('categoryId')}
                >
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </Select>
              </Field>
            </div>
            <Field label="Note" error={errors.note?.message}>
              <Input
                type="text"
                maxLength={200}
                {...register('note')}
              />
            </Field>
            <Button
              className="bg-emerald-600 text-white hover:bg-emerald-500 sm:self-end"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Editing..." : "Edit expense"}
            </Button>
            {errors.root?.message && (
              <p role="alert" className="text-sm text-red-400">
                {errors.root.message}
              </p>
            )}
          </form>
        </div>
      )}
    </>
  );
}
