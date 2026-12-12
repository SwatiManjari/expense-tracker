function SummaryCard({ expenses }) {
  const totalExpenses = expenses.reduce((sum, expense) => {
    return sum + expense.amount;
  }, 0);

  const totalTransactions = expenses.length;

  const highestExpense = expenses.reduce((highest, expense) => {
    return Math.max(highest, expense.amount);
  }, 0);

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
    </section>
  );
}

export default SummaryCard;
