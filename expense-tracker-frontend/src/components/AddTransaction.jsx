import { useState,useEffect } from "react";
import { addTransaction, updateTransaction } from "../api/transactionApi";
import { toast } from "react-toastify";
    function AddTransaction({refreshTransactions,editingTransaction,setEditingTransaction}){
        const [transaction,setTransaction]=useState({
            title:"",
            amount:"",
            type:"",
            category:"",
            date:""
        });

         useEffect(()=>{
            if(editingTransaction){
                setTransaction(editingTransaction)
            }
        },[editingTransaction])

        const handleChange =(e)=>{
            setTransaction({
                ...transaction,
            [e.target.name]:
                e.target.value

            })
        }
        const handleSubmit= async()=>{
            if(transaction.title.trim()===""||
                transaction.amount===""||    
                transaction.type.trim()===""||
                transaction.category.trim()===""||
                transaction.date===""
        )
        {
            toast.error("Please fill all fields")
            return;
        }

        try{
            if(editingTransaction){
                await updateTransaction({
                    ...transaction,
                amount: Number(transaction.amount)
                })
                toast.success("Transaction updated successfully")
            }   
            else{
               await addTransaction({   
            id:Date.now(),
            ...transaction,
        amount: Number(transaction.amount)

    })  
        toast.success("Transaction added successfully")
            }
        
         await refreshTransactions()
         setEditingTransaction(null)
        setTransaction({
            title:"",
            type:"",
            amount:"",
            category:"",
            date:""
        }
        )
        }
        catch(error){
            console.log(error)
        }
        }
       
        return(
        
            <div className="form-card">
                <h2 className="form-title">Add a New Transaction</h2>
           <div className="form-row"> 

            <div className="form-group">
                <label>Title</label>
            <input type="text" value={transaction.title}
            name="title" placeholder="enter title"
            onChange={handleChange}
            /> 
            </div>

            <div className="form-group">

            <label>Amount</label>
            <input type="number" value={transaction.amount}
            name="amount" placeholder="enter the amount"
            onChange={handleChange}/>

            </div>

            </div>
            <div className="form-row">
                <div className="form-group">

                    <label>Type</label>
            <select name="type"
                value={transaction.type}
                onChange={handleChange}>
                    <option value="">Select a type</option>
                    <option value="Income">Income</option>
                    <option value="Expense">Expense</option>
                </select>
                </div>

            <div className="form-group">
                <label>Category</label>
            <input type="text"  value={transaction.category}
                name="category" placeholder="enter category"
                onChange={handleChange}/>
                </div>

                </div>

                <div className="form-group">
                    <label>Date</label>
            <input type="date"  value={transaction.date}
                name="date" placeholder="enter date"
                onChange={handleChange}/>
                </div>
                <button onClick={handleSubmit}>{editingTransaction? "Update" : "Add"} </button>
            </div>
        )
    }
    export default AddTransaction