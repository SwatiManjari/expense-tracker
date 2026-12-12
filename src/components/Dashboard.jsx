import Summarycard from "./Summarycard";
import ExpenseForm from "./ExpenseForm";
import ExpenseList from "./ExpenseList";
import {useState} from "react";

function Dashboard()
{
    const [expenses, setExpenses] = useState([]);

    function addExpense(expense) {
        setExpenses([...expenses, expense]);
    }

    function deleteExpense(id) {
        setExpenses(
            expenses.filter((expense) => expense.id !== id)
        );
    }

    return(
        <div className="dashboard">
            <header className="dashboard-header">
                <div>
                    <h1>Expense tracker</h1>
                    <p>Track your spending. Stay in control.</p>
                </div>
            </header>
            <Summarycard/>
            <div className="dashboard-content">
                <ExpenseForm onAddExpense={addExpense}/>
                <ExpenseList expenses={expenses} onDeleteExpense={deleteExpense}/>
            </div>
        </div>
    )
}

export default Dashboard;