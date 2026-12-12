function ExpenseList({expenses})
{
    return(
        <section>
            <h2>Recent Expenses!!</h2>
            {expenses.length === 0 ? (
                <p>No expenses added yet.</p>
            ) : (
                expenses.map((expense) => (
                    <div key={expense.id}>
                        <h3>{expense.title}</h3>
                        <p>Category: {expense.category}</p>
                        <p>Date: {expense.date}</p>
                        <p>Amount: ₹{expense.amount}</p>
                    </div>
                ))
            )}
        </section>
    )
}

export default ExpenseList;