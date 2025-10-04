import {  Routes,Route} from "react-router-dom";
import SignUp from "./pages/SignUp";
import './App.css';
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./routes/ProtectedRoute";
import Navbar from "./components/Navbar";
import ProductPage from "./pages/ProductPage";
import StockHistoryPage from "./pages/StockHistoryPage";
import SupplierPage from "./pages/SupplierPage";
import ChartPage from "./pages/ChartPage";


function App() {

  return (
    <>
      <Routes>
        <Route  path="/" element ={<SignUp/>} />
        <Route  path="/login" element ={<Login/>} />
        <Route  path="/dashboard" element ={ <ProtectedRoute> <Navbar/>  <Dashboard/>   </ProtectedRoute> } />
        <Route  path="/products" element ={ <ProtectedRoute> <Navbar/>  <ProductPage/>   </ProtectedRoute> } />
        <Route  path="/addStockHistory" element ={ <ProtectedRoute> <Navbar/>  <StockHistoryPage/>   </ProtectedRoute> } />
        <Route  path="/addSupplier" element ={ <ProtectedRoute> <Navbar/>  <SupplierPage/>   </ProtectedRoute> } />
        <Route  path="/reports" element ={ <ProtectedRoute> <Navbar/>  <ChartPage/>   </ProtectedRoute> } />
      </Routes>
    </>
  )
}

export default App
