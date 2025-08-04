import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import "../styles/header.css";

const Header = () => {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const stored = localStorage.getItem("theme") || 'light';
    setTheme(stored);
    document.documentElement.setAttribute("data-theme", stored);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  return (
    <header className="header">
      <nav className="header-nav container">
        <h1 className="header-title">mingleMovies</h1>
        <div className="nav-links">
          <NavLink to="/" className="nav-link">Home</NavLink>
          <NavLink to="/movies" className="nav-link">Movies</NavLink>
          <label className="theme-toggle">
            <input type="checkbox" checked={theme === 'dark'} onChange={toggleTheme} />
            <span className="slider"></span>
          </label>
        </div>
      </nav>
    </header>
  );
};

export default Header;
