export function topCategory(
  monthExpenses: { amount_cents: number; categories: { name: string } }[],
): string {
  if (monthExpenses.length === 0) return "—";

  const totals: Record<string, number> = {};
  monthExpenses.forEach((expense) => {
    if (!Object.hasOwn(totals, expense.categories.name)) {
      totals[expense.categories.name] = expense.amount_cents;
    } else {
      totals[expense.categories.name] =
        totals[expense.categories.name] + expense.amount_cents;
    }
  });
  const arrCategories = Object.values(totals);
  const names = Object.keys(totals);
  const maxIndex = arrCategories.reduce((maxIndex, amount, index) => {
    if (amount > arrCategories[maxIndex]) return index;
    if (
      amount === arrCategories[maxIndex] &&
      names[maxIndex].localeCompare(names[index]) > 0
    )
      return index;
    return maxIndex;
  }, 0);
  return names[maxIndex];
}
