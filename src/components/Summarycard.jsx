function SummaryCard({ expenses }) {
  const totalExpenses = expenses.reduce((sum, expense) => {
    return sum + expense.amount;
  }, 0);

  const totalTransactions = expenses.length;

  const highestExpense = expenses.reduce((highest, expense) => {
    return Math.max(highest, expense.amount);
  }, 0);

  const today = new Date();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();

  const monthlyExpenses = expenses.filter((expense) => {
    const expenseDate = new Date(expense.date);
    return (
      expenseDate.getMonth() === currentMonth &&
      expenseDate.getFullYear() === currentYear
    );
  });

  const monthlyTotal = monthlyExpenses.reduce(
    (sum, expense) => sum + expense.amount,
    0,
  );

  return (
    <section className="summary-cards">
      <div className="summary-card">
        <h3>Total Expenses</h3>
        <p>₹{totalExpenses}</p>
      </div>

      <div className="summary-card">
        <h3>Transactions</h3>
        <p>{totalTransactions}</p>
      </div>

      <div className="summary-card">
        <h3>Highest Expense</h3>
        <p>₹{highestExpense}</p>
      </div>

      <div className="summary-card">
        <h3>This Month</h3>
        <p>₹{monthlyTotal}</p>
      </div>
    </section>
  );
}

export default SummaryCard;
