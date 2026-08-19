import TransactionItem from "./TransactionItem"

function TransactionList({transactions,setEditingTransaction,handleDelete}){


    return(
        <div className="transaction-card">
        {transactions.map((transaction)=>{
         return(
                <TransactionItem
                key={transaction.id}
                transaction={transaction}
                setEditingTransaction={setEditingTransaction}
                handleDelete={handleDelete}
                />
         )      
           })}
        </div>
    )
    

}
export default TransactionList