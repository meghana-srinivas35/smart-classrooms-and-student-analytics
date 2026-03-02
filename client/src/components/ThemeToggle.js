import React from 'react';

const ThemeToggle = ({ isDark, onToggle }) => {
  return (
    <button
      className="theme-toggle"
      onClick={onToggle}
      title={`Switch to ${isDark ? 'light' : 'dark'} theme`}
    >
      {isDark ? (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="2"/>
          <path d="m12 1-1 2m0 18-1 2m11-11-2-1m-18 0-2-1m15.5-6.5-1.5 1.5M6.5 17.5l-1.5 1.5m12-12-1.5 1.5M6.5 6.5l-1.5 1.5" stroke="currentColor" strokeWidth="2"/>
        </svg>
      ) : (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" stroke="currentColor" strokeWidth="2" fill="currentColor"/>
        </svg>
      )}
    </button>
  );
};

export default ThemeToggle;