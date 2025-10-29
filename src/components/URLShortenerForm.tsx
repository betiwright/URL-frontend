import React, { useState } from "react";
import { isValidUrl } from "../utils/urlUtils";
import { shortenUrl } from "@/api/api"; // ✅ use your api integration

interface URLShortenerFormProps {
  onShorten: (link: {
    id: string;
    originalUrl: string;
    shortUrl: string;
    shortCode: string;
    clicks: number;
    createdAt: Date;
  }) => void;
}

const URLShortenerForm: React.FC<URLShortenerFormProps> = ({ onShorten }) => {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!url.trim()) {
      setError("Please enter a URL");
      return;
    }

    if (!isValidUrl(url)) {
      setError("Please enter a valid URL (must start with http:// or https://)");
      return;
    }

    setIsLoading(true);
    try {
      // ✅ use your centralized API function
      const data = await shortenUrl(url);

      const newLink = {
        id: data._id,
        originalUrl: data.longUrl,
        shortUrl: `${import.meta.env.VITE_API_URL}/${data.shortCode}`, // dynamic backend URL
        shortCode: data.shortCode,
        clicks: data.clicks,
        createdAt: new Date(data.createdAt),
      };

      onShorten(newLink);
      setUrl("");
    } catch (err) {
      console.error(err);
      setError("An error occurred while shortening the URL. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form className="url-form" onSubmit={handleSubmit}>
      <div className="input-group">
        <input
          type="text"
          className={`url-input ${error ? "error" : ""}`}
          placeholder="Enter your long URL here..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <button type="submit" className="btn btn-primary" disabled={isLoading}>
          {isLoading ? "Shortening..." : "Shorten"}
        </button>
      </div>
      {error && <div className="error-message">{error}</div>}
    </form>
  );
};

export default URLShortenerForm;
