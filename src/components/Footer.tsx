import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer style={{
      background: '#1f2937',
      color: 'white',
      padding: '3rem 0 1.5rem',
      marginTop: '4rem'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '2rem',
          marginBottom: '2rem'
        }}>
          <div>
            <h4 style={{ fontSize: '1.125rem', fontWeight: '700', marginBottom: '1rem' }}>Short.ly</h4>
            <p style={{ color: '#9ca3af', fontSize: '0.875rem' }}>
              The fastest and most reliable URL shortening service with advanced analytics.
            </p>
          </div>
          <div>
            <h4 style={{ fontSize: '1.125rem', fontWeight: '700', marginBottom: '1rem' }}>Product</h4>
            <ul style={{ listStyle: 'none' }}>
              <li style={{ marginBottom: '0.5rem' }}><a href="#" style={{ color: '#9ca3af', textDecoration: 'none' }}>Features</a></li>
              <li style={{ marginBottom: '0.5rem' }}><a href="#" style={{ color: '#9ca3af', textDecoration: 'none' }}>Pricing</a></li>
              <li style={{ marginBottom: '0.5rem' }}><a href="#" style={{ color: '#9ca3af', textDecoration: 'none' }}>API</a></li>
            </ul>
          </div>
          <div>
            <h4 style={{ fontSize: '1.125rem', fontWeight: '700', marginBottom: '1rem' }}>Company</h4>
            <ul style={{ listStyle: 'none' }}>
              <li style={{ marginBottom: '0.5rem' }}><a href="#" style={{ color: '#9ca3af', textDecoration: 'none' }}>About</a></li>
              <li style={{ marginBottom: '0.5rem' }}><a href="#" style={{ color: '#9ca3af', textDecoration: 'none' }}>Blog</a></li>
              <li style={{ marginBottom: '0.5rem' }}><a href="#" style={{ color: '#9ca3af', textDecoration: 'none' }}>Careers</a></li>
            </ul>
          </div>
          <div>
            <h4 style={{ fontSize: '1.125rem', fontWeight: '700', marginBottom: '1rem' }}>Legal</h4>
            <ul style={{ listStyle: 'none' }}>
              <li style={{ marginBottom: '0.5rem' }}><a href="#" style={{ color: '#9ca3af', textDecoration: 'none' }}>Privacy</a></li>
              <li style={{ marginBottom: '0.5rem' }}><a href="#" style={{ color: '#9ca3af', textDecoration: 'none' }}>Terms</a></li>
              <li style={{ marginBottom: '0.5rem' }}><a href="#" style={{ color: '#9ca3af', textDecoration: 'none' }}>Security</a></li>
            </ul>
          </div>
        </div>
        <div style={{
          borderTop: '1px solid #374151',
          paddingTop: '1.5rem',
          textAlign: 'center',
          color: '#9ca3af',
          fontSize: '0.875rem'
        }}>
          © 2025 Short.ly. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
