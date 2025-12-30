import React, {useState,useEffect} from 'react';


import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Login from "./pages/Auth/Login";
import SignUp from "./pages/Auth/SignUp";
import Home from "./pages/Dashboard/Home";
import Income from "./pages/Dashboard/Income";
import Expense from "./pages/Dashboard/Expense";
import UserProvider from './context/userContext';
import {Toaster} from "react-hot-toast";


const App = () => {
  return (
    <UserProvider>
    <div>
      <Router>
        <Routes>
          <Route path="/" element={<Root />} />
          <Route path="/login" extract element={<Login />} />
          <Route path="/signup" extract element={<SignUp />} />
          <Route path="/dashboard" extract element={<Home />} />
          <Route path="/Income" extract element={<Income />} />
          <Route path="/Expense" extract element={<Expense />} />
          <Route path="/Logout" extract element={<Login />} />
        </Routes>
      </Router>
    </div>
    <Toaster
    toastOptions={{
      className:"",
      style:{
      fontSize:'13px'
    },
    }}
    />
    </UserProvider>
  );
};

export default App;


const Root =()=>{
  //check if token exists in local storage
  const isAuthenticated = !!localStorage.getItem("token");

  //Redirect to dashboard if authenticated, otherwise to login 
  return isAuthenticated ?(
    <Navigate to= "/dashboard" />
  ) : (
    <Navigate to = "/login" />
  );
  
  };
