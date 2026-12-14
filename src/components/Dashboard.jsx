import Summarycard from "./Summarycard";
import ExpenseForm from "./ExpenseForm";
import ExpenseList from "./ExpenseList";
import { useState, useEffect } from "react";

function Dashboard() {
  const [expenses, setExpenses] = useState(
    JSON.parse(localStorage.getItem("expenses")) || [],
  );
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  function addExpense(expense) {
    setExpenses([...expenses, expense]);
  }

  function deleteExpense(id) {
    setExpenses(expenses.filter((expense) => expense.id !== id));
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1>Expense tracker</h1>
          <p>Track your spending. Stay in control.</p>
        </div>
      </header>
      <Summarycard expenses={expenses} />
      <div className="dashboard-content">
        <ExpenseForm onAddExpense={addExpense} />
        <ExpenseList expenses={expenses} onDeleteExpense={deleteExpense} />
      </div>
    </div>
  );
}

export default Dashboard;
