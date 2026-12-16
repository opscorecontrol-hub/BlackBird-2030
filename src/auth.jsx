import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('blackbird_user');
    return stored ? JSON.parse(stored) : null;
  });

  const signup = (email, tierId) => {
    setUser({ email, tierId });
    localStorage.setItem('blackbird_user', JSON.stringify({ email, tierId }));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('blackbird_user');
  };

  return (
    <AuthContext.Provider value={{ user, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}