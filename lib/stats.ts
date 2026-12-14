export function topCategory(monthExpenses: {amount_cents: number; categories: { name: string }}[]): string {
    if (!monthExpenses || monthExpenses.length === 0) return '—'

    const totals: Record<string, number> = {}
    monthExpenses.forEach(expense => {
      if (!Object.hasOwn(totals, expense.categories.name)) {
        totals[expense.categories.name] = expense.amount_cents
      } else {
        totals[expense.categories.name] = totals[expense.categories.name] + expense.amount_cents
      }
    })
    const arrCategories = Object.values(totals)
    console.log(arrCategories)
    console.log(Object.keys(totals))
    const maxIndex = arrCategories.reduce((maxIndex, amount, index) => { 
      if (amount > arrCategories[maxIndex]) return index 
      if (amount === arrCategories[maxIndex] && Object.keys(totals)[maxIndex].localeCompare(Object.keys(totals)[index]) < 0) return index
      return maxIndex
    }, 0);
    return Object.keys(totals)[maxIndex]

  }