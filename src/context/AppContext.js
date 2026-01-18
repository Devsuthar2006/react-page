import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('appUser');
    return saved ? JSON.parse(saved) : { name: 'Guest', visits: 0 };
  });

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  useEffect(() => {
    localStorage.setItem('appUser', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('theme', theme);
  }, [theme]);

  const updateUser = (name) => {
    setUser(prev => ({
      name,
      visits: prev.visits
    }));
  };

  const incrementVisits = () => {
    setUser(prev => ({
      ...prev,
      visits: prev.visits + 1
    }));
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const value = {
    user,
    theme,
    updateUser,
    incrementVisits,
    toggleTheme
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

