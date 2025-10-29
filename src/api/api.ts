// src/api/api.ts
const BASE_URL = import.meta.env.VITE_API_URL;

export async function shortenUrl(longUrl: string) {
  try {
    const res = await fetch(`${BASE_URL}/api/urls/shorten`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ longUrl }),
    });

    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`Failed to shorten URL: ${errorText}`);
    }

    return await res.json();
  } catch (error) {
    console.error("Error shortening URL:", error);
    throw error;
  }
}

export async function getUrlStats() {
  try {
    const res = await fetch(`${BASE_URL}/api/urls/stats`);
    if (!res.ok) throw new Error("Failed to fetch stats");
    return await res.json();
  } catch (error) {
    console.error("Error fetching stats:", error);
    throw error;
  }
}
