import React from 'react';
import { ShortenedLink } from '../types';
import { formatDate, truncateUrl } from '../utils/urlUtils';

interface LinkCardProps {
  link: ShortenedLink;
  onCopy: (url: string) => void;
  onDelete: (id: string) => void;
  onQRCode: (url: string) => void;
}

const LinkCard: React.FC<LinkCardProps> = ({ link, onCopy, onDelete, onQRCode }) => {
  return (
    <div className="link-card">
      <div className="link-header">
        <div className="link-urls">
          <div className="original-url">{truncateUrl(link.originalUrl, 60)}</div>
          <div className="short-url">{link.shortUrl}</div>
        </div>
        <div className="link-actions">
          <button className="icon-btn" onClick={() => onCopy(link.shortUrl)} title="Copy">
            📋
          </button>
          <button className="icon-btn" onClick={() => onQRCode(link.shortUrl)} title="QR Code">
            📱
          </button>
          <button className="icon-btn" onClick={() => onDelete(link.id)} title="Delete">
            🗑️
          </button>
        </div>
      </div>
      <div className="link-footer">
        <span>{formatDate(link.createdAt)}</span>
        <span>{link.clicks} clicks</span>
      </div>
    </div>
  );
};

export default LinkCard;

