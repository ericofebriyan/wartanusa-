const API_KEY = "70b170a79e044f62a1a35d4177616192"; // ganti dengan API key kamu
// BASE_URL tidak dipakai karena kita fetch lewat backend proxy

export async function fetchNews(category = "") {
  try {
    const url = category
  ? `/api/news/${category}`
  : `/api/news`;

    const response = await fetch(url);
    const data = await response.json();
    return data.articles || [];
  } catch (error) {
    console.error("Gagal fetch berita:", error);
    return [];
  }
}
export default {
  server: {
    proxy: {
      "/api": "http://localhost:5000"
    }
  }
}
