import axios from "axios";

const API = "http://localhost:5002/users";

export const registerUser= async (user)=>{
    const response = await axios.post(`${API}/register`,user)
    return response.data;
}

export const loginUser = async (user)=>{
    const response = await axios.post(`${API}/login`,user)
    return response.data;
}

export const getUser =async()=>{
    const token =localStorage.getItem("token");
    const response = await axios.get(`${API}/me`,{
        headers:{
            Authorization: `Bearer ${token}`
        }
    })
    return response.data;
}