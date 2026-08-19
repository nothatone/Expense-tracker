import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

function Navbar(){
    const navigate =useNavigate();
    const [darkMode,setDarkMode]=useState(false);


    const handleLogout =()=> {localStorage.removeItem("token");
    navigate("/login");
    } 
     useEffect(()=>{
        document.documentElement.setAttribute(
            "data-theme", darkMode? "dark":"light"
        );
    },[darkMode])
    return (
        <nav className="navbar">
            <div className="navbar-logo">
                Expense Tracker
            </div>
            <div className="navbar-links">
            <NavLink to="/dashboard">
            Dashboard
            </NavLink>
            <NavLink to="/transactions">
            Transactions
            </NavLink>
            <NavLink to="/analytics">
            Analytics
            </NavLink>
            <button className="darkmode" onClick={()=>setDarkMode(!darkMode)}>{darkMode ? "☀️":"🌙"}</button>
            </div>
            <button onClick={handleLogout}>Logout</button>


        </nav>
    )
}
export default Navbar