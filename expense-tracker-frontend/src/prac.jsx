import "./App.css";
import { useEffect, useState } from "react";
import { deleteTransaction, getTransactions } from "./api/transactionApi";
import TransactionList from "./components/TransactionList";
import AddTransaction from "./components/AddTransaction";
import Summary from "./components/Summary";
import ExpenseChart from "./components/ExpenseChart";
import CategoryChart from "./components/CategoryChart";
import { toast, ToastContainer } from "react-toastify"; 
import "react-toastify/dist/ReactToastify.css"
function App(){
  const [ transactions,setTransactions]=useState([])
  const [ editingTransaction,setEditingTransaction]=useState(null)
  const [sortBy,setSortBy]=useState("latest")
  const [ search,setSearch]=useState("")
  const [ typeFilter, setTypeFilter]=useState("all")

const filteredTransactions= transactions.filter((transaction)=>
  transaction.title.toLowerCase().includes(search.toLowerCase())&&(typeFilter==="all"||transaction.type.toLowerCase()===typeFilter))

  const sortedTransactions=[...filteredTransactions]

  if(sortBy==="highest"){
    sortedTransactions.sort((a,b)=> b.amount-a.amount)
  }
 else if(sortBy==="lowest"){
    sortedTransactions.sort((a,b)=> a.amount-b.amount)
  }
 else if(sortBy==="latest"){
    sortedTransactions.sort((a,b)=> new Date(b.date)-new Date(a.date))
  }
 else if(sortBy==="oldest"){
    sortedTransactions.sort((a,b)=> new Date(a.date)-new Date(b.date))
  }
    const loadTransactions=async()=>{
 const data= await  getTransactions()
setTransactions(data)
    }
    const handleDelete=async(id)=>{
      await deleteTransaction(id)
      toast.success("Transaction deleted successfully")
     await loadTransactions()
    }
useEffect(()=>{
  loadTransactions()
},
[])

return(
  <div className="app-container">
  <h2>Expense Tracker</h2>


  <div className="summary-section">
 <Summary
  
  transactions={transactions}

  />
  </div>
  <div className="form-section">

  <AddTransaction
  refreshTransactions={loadTransactions}
  editingTransaction={editingTransaction}
  setEditingTransaction={setEditingTransaction}
  />

  </div>
  <div className="filter-section">
    <div className="filter-card">
    <h3>Search & Filters</h3>
    <div className="filter-row">
      <select 
  value={sortBy}
  onChange={(e)=> setSortBy(e.target.value)}>
    <option value="latest">Latest</option>
    <option value="oldest">Oldest</option>
    <option value="highest">Highest Amount</option>
    <option value="lowest">Lowest Amount</option>
  </select>
  <select 
  value={typeFilter}
  onChange={(e)=>setTypeFilter(e.target.value)}>
    <option value="all">All</option>
    <option value="income">Income</option>
    <option value="expense">Expense</option>
  </select>
<input type="text"
 value={search}
 placeholder="Search.."
 onChange={(e)=>setSearch(e.target.value)}/>
</div>
</div>
  </div>
  <div className="list-section">

  <TransactionList
    transactions={sortedTransactions}
    setEditingTransaction={setEditingTransaction}
    handleDelete={handleDelete}
  />
  </div>
 <div className="chart-section">
  <h3>Analytics</h3>
  <div className="chart-container">
    <div className="chart-card">
      <h3>Expense Distribution</h3>
      <div className="chart-box">
  <ExpenseChart
  transactions={transactions}/>
  </div>
  </div>
  <div className="chart-card">
    <h3>Category Breakdown</h3>
    <div className="chart-box">
  <CategoryChart
   transactions={transactions}/>
   </div>
   </div>
   </div>
</div>

<ToastContainer />
  </div>
)
}

export default App