import Summarycard from "./Summarycard";
import ExpenseForm from "./ExpenseForm";
import ExpenseList from "./ExpenseList";

function Dashboard()
{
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
                <ExpenseForm/>
                <ExpenseList/>
            </div>
        </div>
    )
}

export default Dashboard;