export const isValidUrl = (url: string): boolean => {
  try {
    const urlObj = new URL(url);
    return urlObj.protocol === 'http:' || urlObj.protocol === 'https:';
  } catch {
    return false;
  }
};

export const generateShortCode = (): string => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
};

export const formatDate = (date: Date): string => {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  
  if (days === 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days} days ago`;
  
  return date.toLocaleDateString();
};

export const truncateUrl = (url: string, maxLength: number = 50): string => {
  if (url.length <= maxLength) return url;
  return url.substring(0, maxLength) + '...';
};

export async function shortenUrl(longUrl: string) {
  const res = await fetch(`${import.meta.env.VITE_API_URL}/api/urls/shorten`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ longUrl }),
  });

  if (!res.ok) {
    throw new Error(`Failed to shorten URL: ${res.statusText}`);
  }

  return await res.json(); // expected: { shortUrl: "https://..." }
}

// get analytics for a short URL
export async function getUrlStats(shortCode: string) {
  const res = await fetch(`${import.meta.env.VITE_API_URL}/api/urls/${shortCode}/stats`);
  if (!res.ok) throw new Error(`Failed to fetch stats`);
  return await res.json();}
  