const API_URL = "http://localhost:3000/api/songs/archive";

// Rechercher des chansons sur Internet Archive
export const searchArchiveSongs = async (query) => {
  try {
    const response = await fetch(
      `${API_URL}/search?q=${encodeURIComponent(query)}`
    );

    if (!response.ok) {
      throw new Error("Erreur lors de la recherche des chansons");
    }

    const data = await response.json();

    return data;
  } catch (error) {
    console.error("Erreur Archive Service :", error);
    throw error;
  }
};