import React from 'react';

interface QRCodeModalProps {
  url: string;
  onClose: () => void;
}

const QRCodeModal: React.FC<QRCodeModalProps> = ({ url, onClose }) => {
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(url)}`;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.7)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    }} onClick={onClose}>
      <div style={{
        background: 'white',
        padding: '2rem',
        borderRadius: '16px',
        textAlign: 'center',
        maxWidth: '400px'
      }} onClick={(e) => e.stopPropagation()}>
        <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem', fontWeight: '700' }}>QR Code</h3>
        <img src={qrCodeUrl} alt="QR Code" style={{ width: '300px', height: '300px', margin: '0 auto' }} />
        <p style={{ marginTop: '1rem', color: '#6b7280', fontSize: '0.875rem' }}>{url}</p>
        <button 
          onClick={onClose}
          style={{
            marginTop: '1.5rem',
            padding: '0.75rem 2rem',
            background: '#667eea',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: '600'
          }}
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default QRCodeModal;
