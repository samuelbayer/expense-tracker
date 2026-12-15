import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Suspense } from "react";
import { connection } from "next/server";
import StatCard from "@/components/stat-card";
import { formatCurrency } from "@/lib/money";
import { dateFormatter } from "@/lib/format";
import { Expense } from "@/types/database.types";
import Link from "next/link";
import { topCategory } from "@/lib/stats";

export default function DashboardPage() {
  return (
    <Suspense fallback={<p className="text-zinc-400">Loading...</p>}>
      <DashboardContent />
    </Suspense>
  );
}

async function DashboardContent() {
  await connection();
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;

  if (!claims) {
    redirect("/login");
  }

  const firstDayOfMonth = new Date().toISOString().slice(0, 8) + "01";

  const { data: monthExpenses, error } = await supabase
    .from("expenses")
    .select("amount_cents, categories(name)")
    .gte("spent_on", firstDayOfMonth)
    .overrideTypes<
      { amount_cents: number; categories: { name: string } }[],
      { merge: false }
    >();

  if (error || !monthExpenses) {
    console.error(error?.message);
    return <p className="text-red-400">Could not load your dashboard.</p>;
  }

  const { data: fiveLastExpenses, error: fiveLastExpensesError } =
    await supabase
      .from("expenses")
      .select(
        "id,amount_cents, spent_on, note,categories(name, color), category_id",
      )
      .order("spent_on", { ascending: false })
      .limit(6)
      .overrideTypes<Expense[], { merge: false }>();

  if (fiveLastExpensesError || !fiveLastExpenses) {
    console.error(fiveLastExpensesError?.message);
    return <p className="text-red-400">Could not load your last expenses.</p>;
  }

  return (
    <>
      <h2 className="text-xl font-semibold">Dashboard</h2>
      <p className="mb-6 text-zinc-400">{claims.email}</p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          label="Spent this month"
          value={formatCurrency(
            monthExpenses.reduce((sum, e) => sum + e.amount_cents, 0),
          )}
        />
        <StatCard
          label="Expenses this month"
          value={String(monthExpenses.length)}
        />
        <StatCard label="Top category" value={topCategory(monthExpenses)} />
      </div>
      <div className="my-10 flex flex-col justify-center gap-4">
        <h3 className="text-lg font-semibold">Recent Expenses</h3>
        {fiveLastExpenses.length === 0 ? (
          <p className="text-zinc-400">You don&apos;t have any expenses</p>
        ) : (
          <div className="relative">
            <ul className="space-y-3">
              {fiveLastExpenses.slice(0, 5).map((expense) => {
                return (
                  <li
                    className="flex items-center justify-between gap-3 rounded border border-zinc-800 bg-zinc-900 p-3"
                    key={expense.id}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="inline-block h-4 w-4 rounded-full"
                        style={{ backgroundColor: expense.categories.color }}
                      />
                      <div>
                        <p className="font-medium">{expense.categories.name}</p>
                        {expense.note && (
                          <p className="text-sm text-zinc-400">
                            {expense.note}
                          </p>
                        )}
                        <p className="text-xs text-zinc-500">
                          {dateFormatter.format(new Date(expense.spent_on))}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <p className="text-center font-semibold tabular-nums">
                        {formatCurrency(expense.amount_cents)}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
            {fiveLastExpenses.length > 5 && (
              <div className="pointer-events-none absolute right-0 bottom-0 left-0 h-16 bg-linear-to-t from-zinc-950 to-transparent"></div>
            )}
          </div>
        )}
        {fiveLastExpenses.length > 5 && fiveLastExpenses.length > 0 && (
          <Link
            href="/expenses"
            className="text-sm text-zinc-400 underline hover:text-zinc-100"
          >
            View all expenses
          </Link>
        )}
      </div>
    </>
  );
}
