import { useState } from "react";
import { Link } from "react-router-dom";
import { loginUser } from "../api/authApi";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";
function Login(){
    
    const [ email, setEmail]=useState("")
    const [ password, setPassword]=useState("")
    const navigate= useNavigate();

    const handleLogin= async (e)=> {
        e.preventDefault();
        const user= {
            email,password
        }

        try{
            const data= await loginUser(user)
            localStorage.setItem("token",data.token);
            toast.success(data.message)
            navigate("/dashboard")
        }
        catch(error){
            console.log(error);
            toast.error(
                error.response?.data?.message || "Login Failed"
            )
        }
    }

    return(
     <div className="auth-page">
    <div className="auth-card">

        <h1>Expense Tracker</h1>

        <h2>Welcome Back</h2>

        <form onSubmit={handleLogin}>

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
                Login
            </button>

        </form>

        <p className="auth-footer">
            Don't have an account?
            <Link to="/register"> Register</Link>
        </p>

    </div>

    <ToastContainer />
</div>
    )
}
export default Login;