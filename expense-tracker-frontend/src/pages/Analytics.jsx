import { useEffect,useState } from "react";
import { getTransactions } from "../api/transactionApi";
import ExpenseChart from "../components/ExpenseChart";
import CategoryChart from "../components/CategoryChart";


function Analytics(){

    const [transactions, setTransactions]=useState([]);

    const loadTransactions =async () => {
        const data = await getTransactions()
        setTransactions(data)
    }
    useEffect(()=>{
        loadTransactions();
    },[])
    return(
        <div className="analytics-page">

            <h2> Analytics </h2>
            <div className="chart-container">
                <div className="chart-card">
                 <h3>   Expense Distribution</h3>
                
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
    )
}
export default Analytics