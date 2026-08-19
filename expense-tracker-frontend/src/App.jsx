import { BrowserRouter, Routes ,Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/navbar";
import Transactions from "./pages/Transactions";
import Analytics from "./pages/Analytics";
function App(){
  return(
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Navigate to ="/login" replace />}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/register" element={<Register/>}/>
      <Route path="/dashboard" element={
        <ProtectedRoute> <Navbar/><Dashboard/> </ProtectedRoute>}/>
        <Route path="/transactions" element={
          <ProtectedRoute><Navbar/><Transactions/></ProtectedRoute>
        }/>

        <Route path="/analytics" element={
          <ProtectedRoute> <Navbar/><Analytics/> </ProtectedRoute>
        }/>

    </Routes>
    
    
    </BrowserRouter>
  )
}
export default App;