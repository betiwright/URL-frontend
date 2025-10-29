import React from 'react';

const Header: React.FC = () => {
  return (
    <header style={{
      background: 'white',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem 20px'
      }}>
        <div style={{
          fontSize: '1.5rem',
          fontWeight: '800',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          Short.ly
        </div>
        <nav style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <a href="#features" style={{ color: '#4b5563', textDecoration: 'none', fontWeight: '500' }}>Features</a>
          <a href="#pricing" style={{ color: '#4b5563', textDecoration: 'none', fontWeight: '500' }}>Pricing</a>
          <a href="#api" style={{ color: '#4b5563', textDecoration: 'none', fontWeight: '500' }}>API</a>
          <button style={{
            padding: '0.5rem 1.5rem',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            fontWeight: '600',
            cursor: 'pointer'
          }}>
            Sign Up
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
