import { mockExpenses } from "@/lib/mock-data";
import { expenseCategories } from "@/lib/constants";

export default function ExpensesPage() {
  return (
    <div className="container-page space-y-4">
      <h1 className="text-2xl font-bold">Expenses</h1>
      <section className="card grid gap-3 md:grid-cols-3">
        <div>
          <label className="label">Month</label>
          <input className="input" type="month" />
        </div>
        <div>
          <label className="label">Category</label>
          <select className="input">
            <option value="">All categories</option>
            {expenseCategories.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="label">Supplier</label>
          <input className="input" placeholder="Search supplier" />
        </div>
      </section>

      <section className="card overflow-auto">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="text-slate-500">
              <th className="p-2">Date</th>
              <th className="p-2">Supplier</th>
              <th className="p-2">Category</th>
              <th className="p-2">Amount</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mockExpenses.map((expense) => (
              <tr key={expense.id} className="border-t border-slate-100">
                <td className="p-2">{expense.expense_date}</td>
                <td className="p-2">{expense.supplier}</td>
                <td className="p-2 capitalize">{expense.category}</td>
                <td className="p-2">R{expense.amount.toFixed(2)}</td>
                <td className="p-2">
                  <button className="btn-secondary mr-2">Edit</button>
                  <button className="btn-secondary">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
