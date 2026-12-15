import { useState, useEffect } from "react";

function ExpenseForm({ onAddExpense, editingExpense, onUpdateExpense }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState("");
  useEffect(() => {
    if (editingExpense) {
      setTitle(editingExpense.title);
      setAmount(editingExpense.amount);
      setCategory(editingExpense.category);
      setDate(editingExpense.date);
    }
  }, [editingExpense]);
  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !amount || !date) {
      alert("Please fill in all fields!");
      return;
    }
    if (Number(amount) <= 0) {
      alert("Amount must be greater than zero!");
      return;
    }
    const newExpense = {
      id: editingExpense ? editingExpense.id : Date.now(),
      title: title.trim(),
      amount: Number(amount),
      category,
      date,
    };
    if (editingExpense) {
      onUpdateExpense(newExpense);
    } else {
      onAddExpense(newExpense);
    }
    setTitle("");
    setAmount("");
    setCategory("Food");
    setDate("");
  }
  return (
    <section>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Expense Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="Food">Food</option>
          <option value="Transport">Transport</option>
          <option value="Shopping">Shopping</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Education">Education</option>
          <option value="Other">Other</option>
        </select>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <button type="submit">
          {editingExpense ? "Update Expense" : "Add Expense"}
        </button>
      </form>
    </section>
  );
}

export default ExpenseForm;
