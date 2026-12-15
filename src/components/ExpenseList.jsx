import { useState } from "react";

function ExpenseList({ expenses, onDeleteExpense, onEditExpense }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredExpenses = expenses.filter((expense) => {
    const matchesSearch = expense.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || expense.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <section>
      <h2>Recent Expenses!!</h2>
      <input
        type="text"
        placeholder="Search Expenses..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
      >
        <option value="All">All Categories</option>
        <option value="Food">Food</option>
        <option value="Transport">Transport</option>
        <option value="Shopping">Shopping</option>
        <option value="Entertainment">Entertainment</option>
        <option value="Education">Education</option>
        <option value="Other">Other</option>
      </select>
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
            <button onClick={() => onEditExpense(expense)}>Edit</button>
          </div>
        ))
      )}
    </section>
  );
}

export default ExpenseList;
