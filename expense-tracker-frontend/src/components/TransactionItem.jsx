function TransactionItem({transaction,setEditingTransaction,handleDelete}){


    return(
        <div className="transaction-card">
            <div className="transaction-header">

            <h3>{transaction.title} </h3>
             <h3>₹{transaction.amount}</h3>
            </div>
            <div className="transaction-info">
            <p>{transaction.category} • {transaction.type}</p>
            <p>{new Date(transaction.date).toLocaleDateString("en-IN",{
                day:'numeric',
                month:"short",
                year:"numeric"
            })}</p>
            </div>
        <div className="transaction-actions">
        <button className="edit-btn" onClick={()=>setEditingTransaction(transaction)}>Edit</button>
        <button className="delete-btn" onClick={()=>{
            const confirmDelete= window.confirm(
                "Are you sure you want to delete this transaction"
            )
            if(confirmDelete){
                handleDelete(transaction.id);
            }
            
            }}>Delete</button>
        </div>
        </div>
    )
}
export default TransactionItem