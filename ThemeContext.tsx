
import React, { createContext, useContext, useState, useEffect } from 'react';

type Theme = 'futuristic' | 'classic';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('vr_theme');
    return (saved as Theme) || 'futuristic';
  });

  useEffect(() => {
    localStorage.setItem('vr_theme', theme);
    const body = document.body;
    body.classList.remove('theme-futuristic', 'theme-classic');
    body.classList.add(`theme-${theme}`);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'futuristic' ? 'classic' : 'futuristic'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
};
