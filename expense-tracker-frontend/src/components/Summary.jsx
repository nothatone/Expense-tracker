function Summary({transactions}){

const income= transactions.filter(transaction=>transaction.type==="Income")
    .reduce((acc,transaction)=>{
        return acc+transaction.amount;
    },0)
const expense= transactions.filter(transaction=>transaction.type==="Expense")
    .reduce((acc,transaction)=>{
        return acc+transaction.amount
    },0)
    const balance =income-expense

return (                
    <div className="summary-container">
    <div className="summary-card">
    <h3>Balance</h3>
    <p>₹{balance.toLocaleString("en-IN")}</p>
    </div>
    <div className="summary-card">
    <h3>Income</h3>
    <p>₹{income.toLocaleString("en-IN")}</p>
    </div>
    <div className="summary-card">
    <h3>Expense</h3>
    <p>₹{expense.toLocaleString("en-IN")}</p>
    </div>
    </div>
)
}

export default Summary