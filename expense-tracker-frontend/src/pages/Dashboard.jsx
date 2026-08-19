import "../App.css";
import { useEffect, useState } from "react";
import { getTransactions } from "../api/transactionApi";

import Summary from "../components/Summary";
import RecentTransactions from "../components/RecentTransactions";
import { getUser } from "../api/authApi";

function Dashboard(){
  const [ transactions,setTransactions]=useState([])
  const [user,setUser]=useState(null)

  const loadUser= async()=>{
    const data= await getUser()
    setUser(data)
  }

    const loadTransactions=async()=>{
 const data= await  getTransactions()
setTransactions(data)
    }

useEffect(()=>{
  // eslint-disable-next-line react-hooks/set-state-in-effect
  loadTransactions();
  loadUser();
},
[]);

return(
  <div className="app-container">
  
  <div className="dashboard-header">
    <h2>Welcome back, {user?.name}</h2>
<p>Here's your financial overview.</p>
  </div>
      

  <div className="summary-section">
 <Summary
  
  transactions={transactions}

  />
  </div>
  <RecentTransactions
  transactions={transactions}
  />

  </div>
)
}

export default Dashboard;