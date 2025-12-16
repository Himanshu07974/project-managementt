import React from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Products from "./pages/Products";
const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/products" element={<Products />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
