import React, { useState, useContext, createContext } from 'react';
import './App.css';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function ThemeComponent() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className={`container ${theme}`}>
      <h1>Tema com useContext</h1>
      <p>
        <img className='image' src="theme.png"/>
      </p>
      <h1>Tema atual: {theme}</h1>
      <button className="primary" onClick={toggleTheme}>
        Alternar Tema
      </button>
    </div>
  );
}