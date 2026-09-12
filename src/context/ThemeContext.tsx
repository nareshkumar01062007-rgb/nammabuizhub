import React, { createContext, useContext, useState, useEffect } from 'react';

export type ThemeMode = 'light' | 'dark';

interface ThemeContextType {
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Default to the new warm editorial light theme as requested, with localStorage persistence
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('namma-biz-theme');
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
    return 'light'; // New primary theme: Warm Editorial Light
  });

  useEffect(() => {
    localStorage.setItem('namma-biz-theme', theme);
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(theme);
    if (theme === 'dark') {
      document.body.style.backgroundColor = '#0b0d12';
      document.body.style.color = '#f1f3f7';
    } else {
      document.body.style.backgroundColor = '#fbfbfa';
      document.body.style.color = '#191b1f';
    }
  }, [theme]);

  const toggleTheme = () => {
    setThemeState((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const setTheme = (newTheme: ThemeMode) => {
    setThemeState(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
