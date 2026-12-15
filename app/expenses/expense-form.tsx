"use client";

import { createExpense } from "./actions";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import Select from "@/components/ui/select";
import Field from "@/components/ui/field";
import { useForm } from "react-hook-form";
import { expenseSchema } from "@/lib/validations/expense";
import { zodResolver } from '@hookform/resolvers/zod'

type Props = { categories: { id: string; name: string }[] };


export default function ExpenseForm({ categories }: Props) {
  const {
    register,
    handleSubmit,
    getValues,
    setError,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({ resolver: zodResolver(expenseSchema) });

  async function onSubmit() {
    const result = await createExpense(getValues())
    if (result?.error) {
      setError('root', { message: result.error })   // error del servidor
      return
    }
    reset()
  }

  return (
    <form
      className="my-4 flex flex-col gap-4 rounded border border-zinc-800 bg-zinc-900 p-4"
      onSubmit={handleSubmit(onSubmit)} noValidate
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Field label="Amount" error={errors.amount?.message}>
          <Input
            type="text"
            required
            inputMode="decimal"
            placeholder="12.50"
            {...register('amount',)}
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
            <option value="">Select a category</option>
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
        {isSubmitting ? "Adding..." : "Add expense"}
      </Button>
      {errors.root?.message && (
        <p role="alert" className="text-sm text-red-400">
          {errors.root.message}
        </p>
      )}
    </form>
  );
}
