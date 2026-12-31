const SEARCH_URL = "https://www.googleapis.com/youtube/v3/search";

async function searchGospel(query = "") {
  const params = new URLSearchParams({
    part: "snippet",
    type: "video",
    videoCategoryId: "10",       // Musique
    videoEmbeddable: "true",     // lisible dans ton appli
    q: `${query} gospel`.trim(), // ajoute toujours « gospel »
    maxResults: "12",
    key: process.env.YOUTUBE_API_KEY,
  });

  const response = await fetch(`${SEARCH_URL}?${params}`);
  if (!response.ok) {
    throw new Error(`YouTube : erreur ${response.status}`);
  }

  const data = await response.json();
  return data.items.map((item) => ({
    videoId: item.id.videoId,
    title: item.snippet.title.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&"),
    channel: item.snippet.channelTitle,
    thumbnail: item.snippet.thumbnails.medium.url,
  }));
}

module.exports = { searchGospel };