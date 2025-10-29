// import React, { useState } from 'react';
// import { ShortenedLink, Stats } from '../types';
// import { generateShortCode } from '../utils/urlUtils';
// import URLShortenerForm from './URLShortenerForm';
// import LinkCard from './linkCard';
// import StatCard from './StatCard';
// import FeatureCard from './FeatureCard';
// import Toast from './Toast';
// import QRCodeModal from './QRCodeModal';
// import Footer from './Footer';
// import Header from './Header';
// import '../styles.css';



// const AppLayout: React.FC = () => {
//   const [links, setLinks] = useState<ShortenedLink[]>([
//     {
//       id: '1',
//       originalUrl: 'https://www.example.com/very-long-url-that-needs-shortening',
//       shortUrl: 'https://short.ly/abc123',
//       shortCode: 'abc123',
//       clicks: 145,
//       createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
//     },
//     {
//       id: '2',
//       originalUrl: 'https://github.com/user/repository/pull/123',
//       shortUrl: 'https://short.ly/xyz789',
//       shortCode: 'xyz789',
//       clicks: 89,
//       createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)
//     },
//     {
//       id: '3',
//       originalUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
//       shortUrl: 'https://short.ly/yt4567',
//       shortCode: 'yt4567',
//       clicks: 234,
//       createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
//     },
//     {
//       id: '4',
//       originalUrl: 'https://medium.com/@author/amazing-article-about-technology',
//       shortUrl: 'https://short.ly/med890',
//       shortCode: 'med890',
//       clicks: 67,
//       createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)
//     },
//     {
//       id: '5',
//       originalUrl: 'https://www.amazon.com/product/dp/B08N5WRWNW',
//       shortUrl: 'https://short.ly/amz456',
//       shortCode: 'amz456',
//       clicks: 178,
//       createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000)
//     },
//     {
//       id: '6',
//       originalUrl: 'https://docs.google.com/spreadsheets/d/1234567890',
//       shortUrl: 'https://short.ly/gsh123',
//       shortCode: 'gsh123',
//       clicks: 45,
//       createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000)
//     },
//     {
//       id: '7',
//       originalUrl: 'https://twitter.com/username/status/1234567890',
//       shortUrl: 'https://short.ly/tw9012',
//       shortCode: 'tw9012',
//       clicks: 312,
//       createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
//     },
//     {
//       id: '8',
//       originalUrl: 'https://www.linkedin.com/in/john-doe-profile',
//       shortUrl: 'https://short.ly/li3456',
//       shortCode: 'li3456',
//       clicks: 98,
//       createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000)
//     }
//   ]);

//   const [toast, setToast] = useState<string | null>(null);
//   const [qrCodeUrl, setQrCodeUrl] = useState<string | null>(null);


//   const handleShorten = (url: string) => {
//     const shortCode = generateShortCode();
//     const newLink: ShortenedLink = {
//       id: Date.now().toString(),
//       originalUrl: url,
//       shortUrl: `https://short.ly/${shortCode}`,
//       shortCode,
//       clicks: 0,
//       createdAt: new Date()
//     };
//     setLinks([newLink, ...links]);
//     setToast('URL shortened successfully!');
//   };

//   const handleCopy = (url: string) => {
//     navigator.clipboard.writeText(url);
//     setToast('Copied to clipboard!');
//   };

//   const handleDelete = (id: string) => {
//     setLinks(links.filter(link => link.id !== id));
//     setToast('Link deleted successfully!');
//   };

//   const handleQRCode = (url: string) => {
//     setQrCodeUrl(url);
//   };


//   const stats: Stats = {
//     totalLinks: links.length,
//     totalClicks: links.reduce((sum, link) => sum + link.clicks, 0),
//     mostPopular: links.length > 0 ? links.reduce((max, link) => link.clicks > max.clicks ? link : max) : null
//   };

//   return (
//     <>
//       <Header />
//       <div className="hero">
//         <div className="container">
//           <h1>Shorten Your URLs Instantly</h1>
//           <p>Fast, reliable, and free URL shortening service with analytics</p>
//           <URLShortenerForm onShorten={handleShorten} />
//         </div>
//       </div>


//       <div className="container">
//         <div className="stats-grid">
//           <StatCard value={stats.totalLinks} label="Total Links Created" />
//           <StatCard value={stats.totalClicks} label="Total Clicks" />
//           <StatCard value={stats.mostPopular?.clicks || 0} label="Most Popular Link" />
//         </div>

//         {links.length > 0 && (
//           <div className="links-section">
//             <h2 className="section-title">Your Shortened Links</h2>
//             <div className="links-grid">
//               {links.map(link => (
//                 <LinkCard
//                   key={link.id}
//                   link={link}
//                   onCopy={handleCopy}
//                   onDelete={handleDelete}
//                   onQRCode={handleQRCode}
//                 />

//               ))}
//             </div>
//           </div>
//         )}
//       </div>

//       <div className="features-section">
//         <div className="container">
//           <h2 className="section-title">Why Choose Our Service?</h2>
//           <div className="features-grid">
//             <FeatureCard
//               icon="https://d64gsuwffb70l.cloudfront.net/68f8c65405272c7d2a9af0f1_1761134209044_aa3fbac5.webp"
//               title="Lightning Fast"
//               description="Shorten URLs in milliseconds with our optimized infrastructure"
//             />
//             <FeatureCard
//               icon="https://d64gsuwffb70l.cloudfront.net/68f8c65405272c7d2a9af0f1_1761134209747_ef37ddcc.webp"
//               title="Detailed Analytics"
//               description="Track clicks, locations, and referrers for all your links"
//             />
//             <FeatureCard
//               icon="https://d64gsuwffb70l.cloudfront.net/68f8c65405272c7d2a9af0f1_1761134210448_a6a48a67.webp"
//               title="Secure & Reliable"
//               description="Enterprise-grade security with 99.9% uptime guarantee"
//             />
//           </div>
//         </div>
//       </div>

//       {toast && <Toast message={toast} onClose={() => setToast(null)} />}
//       {qrCodeUrl && <QRCodeModal url={qrCodeUrl} onClose={() => setQrCodeUrl(null)} />}
//       <Footer />
//     </>


//   );
// };

// export default AppLayout;


import React, { useState, useEffect } from 'react';
import { ShortenedLink, Stats } from '../types';
import URLShortenerForm from './URLShortenerForm';
import LinkCard from './linkCard';
import StatCard from './StatCard';
import FeatureCard from './FeatureCard';
import Toast from './Toast';
import QRCodeModal from './QRCodeModal';
import Footer from './Footer';
import Header from './Header';
import '../styles.css';

const AppLayout: React.FC = () => {
  const [links, setLinks] = useState<ShortenedLink[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const [qrCodeUrl, setQrCodeUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch links on component mount
  useEffect(() => {
    const fetchLinks = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/urls');
        if (!response.ok) {
          throw new Error('Failed to fetch links');
        }
        const data = await response.json();
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const formattedLinks: ShortenedLink[] = data.map((item: any) => ({
          id: item._id,
          originalUrl: item.longUrl,
          shortUrl: `https://short.ly/${item.shortCode}`,
          shortCode: item.shortCode,
          clicks: item.clicks,
          createdAt: new Date(item.createdAt),
          lastClickedAt: item.lastClickedAt ? new Date(item.lastClickedAt) : undefined,
        }));
        setLinks(formattedLinks);
      } catch (err) {
        setToast('Failed to load links. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchLinks();
  }, []);

  const handleShorten = (newLink: ShortenedLink) => {
    setLinks([newLink, ...links]);
    setToast('URL shortened successfully!');
  };

  const handleCopy = (url: string) => {
    navigator.clipboard.writeText(url);
    setToast('Copied to clipboard!');
  };

  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`http://localhost:5000/api/urls/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error('Failed to delete link');
      }
      setLinks(links.filter((link) => link.id !== id));
      setToast('Link deleted successfully!');
    } catch (err) {
      setToast('Failed to delete link. Please try again.');
    }
  };

  const handleQRCode = (url: string) => {
    setQrCodeUrl(url);
  };

  const stats: Stats = {
    totalLinks: links.length,
    totalClicks: links.reduce((sum, link) => sum + link.clicks, 0),
    mostPopular: links.length > 0 ? links.reduce((max, link) => (link.clicks > max.clicks ? link : max)) : null,
  };

  return (
    <>
      <Header />
      <div className="hero">
        <div className="container">
          <h1>Shorten Your URLs Instantly</h1>
          <p>Fast, reliable, and free URL shortening service with analytics</p>
          <URLShortenerForm onShorten={handleShorten} />
        </div>
      </div>

      <div className="container">
        {isLoading ? (
          <p>Loading links...</p>
        ) : (
          <>
            <div className="stats-grid">
              <StatCard value={stats.totalLinks} label="Total Links Created" />
              <StatCard value={stats.totalClicks} label="Total Clicks" />
              <StatCard value={stats.mostPopular?.clicks || 0} label="Most Popular Link" />
            </div>

            {links.length > 0 ? (
              <div className="links-section">
                <h2 className="section-title">Your Shortened Links</h2>
                <div className="links-grid">
                  {links.map((link) => (
                    <LinkCard
                      key={link.id}
                      link={link}
                      onCopy={handleCopy}
                      onDelete={handleDelete}
                      onQRCode={handleQRCode}
                    />
                  ))}
                </div>
              </div>
            ) : (
              <p>No links created yet.</p>
            )}
          </>
        )}
      </div>

      <div className="features-section">
        <div className="container">
          <h2 className="section-title">Why Choose Our Service?</h2>
          <div className="features-grid">
            <FeatureCard
              icon="https://d64gsuwffb70l.cloudfront.net/68f8c65405272c7d2a9af0f1_1761134209044_aa3fbac5.webp"
              title="Lightning Fast"
              description="Shorten URLs in milliseconds with our optimized infrastructure"
            />
            <FeatureCard
              icon="https://d64gsuwffb70l.cloudfront.net/68f8c65405272c7d2a9af0f1_1761134209747_ef37ddcc.webp"
              title="Detailed Analytics"
              description="Track clicks, locations, and referrers for all your links"
            />
            <FeatureCard
              icon="https://d64gsuwffb70l.cloudfront.net/68f8c65405272c7d2a9af0f1_1761134210448_a6a48a67.webp"
              title="Secure & Reliable"
              description="Enterprise-grade security with 99.9% uptime guarantee"
            />
          </div>
        </div>
      </div>

      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
      {qrCodeUrl && <QRCodeModal url={qrCodeUrl} onClose={() => setQrCodeUrl(null)} />}
      <Footer />
    </>
  );
};

export default AppLayout;