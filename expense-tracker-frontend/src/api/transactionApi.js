import axios from "axios";

const API ="http://localhost:5002/transactions"

export const getTransactions=async()=>{
    const token = localStorage.getItem("token")
const response=  await  axios.get(API,{
    headers:{
        Authorization : `Bearer ${token}`
    }
})
return response.data;
}

export const addTransaction=async(transaction)=>{
    const token = localStorage.getItem("token")
    console.log("Token",token)
    const response =await axios.post(API,transaction,{
        headers:{
            Authorization : `Bearer ${token}`
        }
    })
    return response.data
}

export const updateTransaction =async(transaction)=>{

    const token = localStorage.getItem("token")
    const response =await axios.put(`${API}/${transaction.id}`,transaction,{
        headers:{
            Authorization: `Bearer ${token}`
        }
    })
    return response.data
}

export const deleteTransaction= async(id)=>{
    const token = localStorage.getItem("token")
    const response = await axios.delete(`${API}/${id}`,{
        headers:{
            Authorization: `Bearer ${token}`
        }
    })
    return response.data
}