import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../auth'

function Nav() {
  const { user } = useAuth()
  return (
    <nav className="nav">
      <Link to="/" className="brand">BlackBird-2030</Link>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/pricing">Pricing</Link>
        {user ? (
          <>
            <Link to="/member">Dashboard</Link>
            <Link to="/profile">Profile</Link>
            <Link to="/content">Community</Link>
            <Link to="/billing">Billing</Link>
            <Link to="/logout">Logout</Link>
          </>
        ) : (
          <Link to="/signup">Join</Link>
        )}
      </div>
    </nav>
  )
}

export default Nav