
const axios = require('axios');

const ARCHIVE_URL = 'https://archive.org/advancedsearch.php';
const METADATA_URL = 'https://archive.org/metadata';

// Rechercher des chansons audio
const searchArchiveSongs = async (query) => {
  if (!query || !query.trim()) {
    throw new Error('Une recherche est nécessaire.');
  }

  const response = await axios.get(ARCHIVE_URL, {
    params: {
      q: `date:[2010-01-01 TO 2026-12-31] AND mediatype:audio AND (${['title', 'creator', 'subject']
        .map(field => `${field}:"${query.trim().replace(/"/g, '\\"')}"`)
        .join(' OR ')})`,
      fl: ['identifier', 'title', 'creator', 'date', 'description'],
      rows: 10,
      page: 1,
      output: 'json'
    }
  });

  return response.data.response.docs;
};

// Récupérer les fichiers audio d'une chanson
const getArchiveAudio = async (identifier) => {
  if (!identifier) {
    throw new Error('Un identifiant Internet Archive est nécessaire.');
  }

  const response = await axios.get(`${METADATA_URL}/${encodeURIComponent(identifier)}`);

  const files = response.data.files || [];

  const audioExtensions = /\.(mp3|ogg|flac|m4a|wav|aiff)$/i;

  const audioFiles = files
    .filter(file => audioExtensions.test(file.name || ''))
    .map(file => ({
      name: file.name,
      format: file.format,
      size: file.size,
      url: `https://archive.org/download/${encodeURIComponent(identifier)}/${file.name.split('/').map(encodeURIComponent).join('/')}`
    }));

  return {
    identifier,
    title: response.data.metadata?.title,
    artist: response.data.metadata?.creator,
    audioFiles
  };
};

// Rechercher des vidéos
const searchArchiveVideos = async (query) => {
  const text = query.trim().replace(/"/g, '\\"');

  const response = await axios.get(ARCHIVE_URL, {
    params: {
      q: `mediatype:movies AND (title:"${text}" OR creator:"${text}" OR subject:"${text}")`,
      fl: ['identifier', 'title', 'creator'],
      rows: 10,
      output: 'json'
    }
  });

  return response.data.response.docs;
};

// Récupérer les fichiers MP4 d'une vidéo
const getArchiveVideo = async (identifier) => {
  const response = await axios.get(`${METADATA_URL}/${encodeURIComponent(identifier)}`);

  const videoFiles = (response.data.files || [])
    .filter(file => /\.mp4$/i.test(file.name || ''))
    .map(file => ({
      name: file.name,
      url: `https://archive.org/download/${encodeURIComponent(identifier)}/${file.name.split('/').map(encodeURIComponent).join('/')}`
    }));

  return { identifier, title: response.data.metadata?.title, videoFiles };
};



module.exports = {
  searchArchiveSongs,
  getArchiveAudio,
  searchArchiveVideos,
  getArchiveVideo
};
