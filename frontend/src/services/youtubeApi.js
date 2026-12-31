 export async function searchYoutube(query) {
  const params = new URLSearchParams({ q: query });
  const response = await fetch(`http://localhost:3000/api/youtube/search?${params}`);
  if (!response.ok) throw new Error('La recherche a échoué.');
  return response.json();
}