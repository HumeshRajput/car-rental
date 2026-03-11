import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./Component/Layout";
import Home from "./Component/Home";
import Login from "./Component/Pages/Login";
import Register from "./Component/Pages/Register";

const App = () => {
  return (
    <BrowserRouter>
      <Layout />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;