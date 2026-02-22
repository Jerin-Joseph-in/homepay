import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('homepay_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = (email, password) => {
    // Mock login that just finds a user by email
    const users = JSON.parse(localStorage.getItem('homepay_db_users') || '[]');
    const foundUser = users.find(u => u.email === email && u.password === password);
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('homepay_user', JSON.stringify(foundUser));
      return { success: true };
    }
    return { success: false, error: 'Invalid email or password' };
  };

  const signup = (name, email, password, role, department = '', semester = '', division = '') => {
    const users = JSON.parse(localStorage.getItem('homepay_db_users') || '[]');
    if (users.some(u => u.email === email)) {
      return { success: false, error: 'Email already exists' };
    }
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password,
      role, // 'student' | 'rep' | 'admin'
      department,
      semester,
      division
    };
    users.push(newUser);
    localStorage.setItem('homepay_db_users', JSON.stringify(users));

    // Auto login
    setUser(newUser);
    localStorage.setItem('homepay_user', JSON.stringify(newUser));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('homepay_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
