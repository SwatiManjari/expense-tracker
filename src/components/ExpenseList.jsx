import { useState } from "react";

function ExpenseList({ expenses, onDeleteExpense }) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredExpenses = expenses.filter((expense) =>
    expense.title.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <section>
      <h2>Recent Expenses!!</h2>
      <input
        type="text"
        placeholder="Search Expenses..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      {filteredExpenses.length === 0 ? (
        <p>No expenses added yet.</p>
      ) : (
        filteredExpenses.map((expense) => (
          <div key={expense.id}>
            <h3>{expense.title}</h3>
            <p>Category: {expense.category}</p>
            <p>Date: {expense.date}</p>
            <p>Amount: ₹{expense.amount}</p>
            <button onClick={() => onDeleteExpense(expense.id)}>Delete</button>
          </div>
        ))
      )}
    </section>
  );
}

export default ExpenseList;
