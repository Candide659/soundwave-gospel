const songRoutes = require('./routes/songRoutes');
const express = require('express');
const artistRoutes = require('./routes/artistRoutes');
const cors = require('cors');
const  youtubeRoutes = require('./routes/youtubeRoutes.js');
const app = express();
app.use(cors({
  origin: 'http://localhost:5173'
}));

app.use(express.json());

app.use('/api/songs', songRoutes);
app.use('/api/artists', artistRoutes);
app.use("/api/youtube", youtubeRoutes);
const PORT = 3000;
app.get('/', (req, res) => {
  res.send('Bienvenue sur SoundWave Gospel !');
});

app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});
























































/*1. Notre feuille de route
Voici le parcours complet du projet.
SoundWave Gospel
En cours

Progression indicative : initialisation du projet commencée.

Phase 1 — Initialisation
En cours
- [x] Créer le dossier principal.
- [x] Créer le dossier backend.
- [x] Initialiser Node.js.
- [x] Installer Express.
- [x] Créer index.js.
- [ ] Préparer le script de démarrage et vérifier le serveur.
- [ ] Initialiser le frontend avec Vite et React.
- [ ] Installer Tailwind CSS.
 
Phase 2 — Construction du backend
  
  À venir
- [ ] Organiser les dossiers (routes, controllers, services, etc.).
- [ ] Comprendre les routes Express.
- [ ] Créer les premières routes API.
- [ ] Gérer les erreurs.
- [ ] Configurer les variables d'environnement.
  
Phase 3 — Construction du frontend
  
  À venir
- [ ] Organiser les composants React.
- [ ] Créer la navigation.
- [ ] Construire la page d'accueil.
- [ ] Créer le catalogue musical.
- [ ] Créer les pages de détails des artistes et chansons.
- [ ] Installer et configurer le lecteur audio.
 
Phase 4 — Données et API
  
  À venir
- [ ] Choisir une source de données musicales.
- [ ] Connecter le frontend au backend.
- [ ] Récupérer les artistes et les morceaux.
- [ ] Ajouter la recherche et les filtres.
  
Phase 5 — Fonctionnalités avancées
  
  À venir
- [ ] Lecture et contrôle audio.
- [ ] Gestion des favoris.
- [ ] Création de playlists.
- [ ] Gestion des utilisateurs si nécessaire.
  
Phase 6 — Finalisation
  
  À venir
- [ ] Responsive design.
- [ ] Tests et corrections.
- [ ] Optimisation.
- [ ] Déploiement. */ 