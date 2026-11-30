import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Suspense } from 'react'
import { connection } from 'next/server'
import StatCard from '@/components/stat-card'
import { formatCurrency } from '@/lib/money'

export default function DashboardPage() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <DashboardContent />
    </Suspense>
  )
}


async function DashboardContent() {
  await connection()
  const supabase = await createClient()
  const { data } = await supabase.auth.getClaims()
  const claims = data?.claims

  if (!claims) {
    redirect('/login')
  }

  const firstDayOfMonth = new Date().toISOString().slice(0, 8) + '01'

  const { data: monthExpenses, error } = await supabase
    .from('expenses')
    .select('amount_cents, categories(name)')
    .gte('spent_on', firstDayOfMonth)
    .overrideTypes<{ amount_cents: number; categories: { name: string } }[], { merge: false }>()

  if (error || !monthExpenses) {
    console.error(error.message)
    return <p className="text-red-400">Could not load your dashboard.</p>
  }

  function topCategory(): string {
    if (!monthExpenses || monthExpenses.length === 0) return '-'

    const totals: Record<string, number> = {}
    monthExpenses.forEach(expense => {
      if (!Object.hasOwn(totals, expense.categories.name)) {
        totals[expense.categories.name] = expense.amount_cents
      } else {
        totals[expense.categories.name] = totals[expense.categories.name] + expense.amount_cents
      }
    })
    console.log(Object.entries(totals))
    const arrCategories = Object.values(totals)
    const maxIndex = arrCategories.reduce((maxIndex, amount, index) => {
      return amount > arrCategories[maxIndex] ? index : maxIndex;
    }, 0);
    return Object.keys(totals)[maxIndex]
  }

  return (
    <>
      <h2 className="text-xl font-semibold">Dashboard</h2>
      <p className='text-zinc-400 mb-6'>{claims.email}</p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Spent this month" value={formatCurrency(monthExpenses.reduce((sum, e) => sum + e.amount_cents, 0))} />
        <StatCard label="Expenses this month" value={String(monthExpenses.length)} />
        <StatCard label="Top category" value={topCategory()} />
      </div>
    </>
  )
}
