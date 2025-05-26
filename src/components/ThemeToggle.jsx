import React, { useEffect, useState } from 'react';

const ThemeToggle = () => {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <button
      onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      aria-label="Toggle dark mode"
      style={{
        alignSelf: 'flex-end',
        background: 'none',
        border: '1px solid var(--border)',
        padding: '0.5rem 1rem',
        borderRadius: 'var(--radius)',
        fontSize: '0.9rem',
        color: 'var(--text)',
        cursor: 'pointer',
      }}
    >
      {theme === 'light' ? '🌙 Dark mode' : '☀️ Light mode'}
    </button>
  );
};

export default ThemeToggle;
