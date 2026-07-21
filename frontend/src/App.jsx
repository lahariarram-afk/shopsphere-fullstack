import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Cart from "./pages/Cart";
import Navbar from "./Components/Navbar";
import ProtectedRoute from "./Components/ProtectedRoute";

function App() {
  return (
    <>
    <Navbar cartCount={0}/>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/cart" 
        element={
        <ProtectedRoute>
          <Cart/>
        </ProtectedRoute>}
      />
    </Routes>
    </>
    
  );
}

export default App;
