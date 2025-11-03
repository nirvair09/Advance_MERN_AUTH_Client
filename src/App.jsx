import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import { Routes, Route, Navigate } from "react-router-dom";
import Login from './pages/Login'
import Signup from './pages/Signup'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'
import Dashboard from './pages/Dashboard'
import ProtectedRoute from './components/ProtectedRoute'
function App() {

  return (
    <>
      <Navbar />
      <div className='container'>
        <Routes>
          <Route path='/' element={<Navigate to="/login" />} />
          <Route path='/login' element={<Login />} />
          <Route path="/signup" element={<Signup />} />
         
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
{/*     
          <Route path="/forget-password" element={<ForgotPassword />} />
          <Route path="/reset/:resetPasswordToken" element={<ResetPassword />} />
          <Route path="/verify/:token" element={<Verify />} /> */}


        </Routes>
      </div>
    </>
  )
}

export default App
