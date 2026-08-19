import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../api/authApi";
import { useState } from "react";
import { ToastContainer,toast } from "react-toastify";
function Register(){

    const [name, setName]=useState("")
    const [ email, setEmail]=useState("")
    const [ password, setPassword]=useState("")

    const navigate= useNavigate();

    const handleRegister = async (e)=>{
        e.preventDefault();

        const user ={
            name, password, email
        }

        try{
        const data =  await registerUser(user)
        toast.success(data.message);
        navigate("/login")
        }
        catch(error){
            toast.error(
                error.response?.data?.message || "Registration Failed"
            )
        }
    }
    return(
     <div className="auth-page">
    <div className="auth-card">

        <h1>Expense Tracker</h1>

        <h2>Create Account</h2>

        <form onSubmit={handleRegister}>

            <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <button type="submit">
                Create Account
            </button>

        </form>

        <p className="auth-footer">
            Already have an account?
            <Link to="/login"> Login</Link>
        </p>

    </div>

    <ToastContainer />
</div>
    )
}
export default Register;