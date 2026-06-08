import React from "react";
import { Routes, Route, Outlet,Navigate } from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Register";
import Home from "./components/Home";
import Profile from "./components/Profile";
import AllBooks from "./components/AllBooks";
import Cart from "./components/Cart";
import BookDetails from "./components/BookDetails";
import PlaceOrder from "./components/PlaceOrder";

const ProtectedRoute = ({ children }) => {
    const token = localStorage.getItem("token");
    return token ? children : <Navigate to="/login" />;
  };

const App = () => {
  return (
    <main className="min-h-screen">
      <Routes>
        <Route exact path="/register" element={<Register />} />
        <Route exact path="/login" element={<Login />} />
        
        <Route
          element={
            <ProtectedRoute>
              <Outlet />
            </ProtectedRoute>
          }
        >
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<Profile/>}/>
          <Route path="/allbooks" element={<AllBooks/>}/>
          <Route path="/cart" element={<Cart/>}/>
          <Route path="/book/:bookId" element={<BookDetails/>}/>
          <Route path="/placeorder" element={<PlaceOrder/>}/>
          {/* add more routes */}
        </Route>
      </Routes>
    </main>
  );
};

export default App;
