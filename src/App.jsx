import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import { AuthProvider } from './auth'
import Nav from './components/Nav'
import Home from './pages/Home'
import Pricing from './pages/Pricing'
import Signup from './pages/Signup'
import MemberDashboard from './pages/MemberDashboard'
import Profile from './pages/Profile'
import ContentArea from './pages/ContentArea'
import Billing from './pages/Billing'
import { useNavigate } from 'react-router-dom'
import { useAuth as useBlackbirdAuth } from './auth'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/member" element={<MemberDashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/content" element={<ContentArea />} />
          <Route path="/billing" element={<Billing />} />
          <Route path="/logout" element={<Logout />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

function Logout() {
  const { logout } = useBlackbirdAuth()
  const navigate = useNavigate()
  logout()
  navigate('/')
  return null
}