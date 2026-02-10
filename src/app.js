// Point d'entrée principal de l'application Express                                                                                                                                    
// Configure les middlewares globaux et les routes                                                                                                                                      

import express from 'express';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';
import artistRoutes from './routes/artistRoutes.js';
import albumRoutes from './routes/albumRoutes.js';
import playlistRoutes from './routes/playlistRoutes.js';

// charge les variables d'environnement                                                                                                                                                 
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares globaux                                                                                                                                                                  
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// routes                                                                                                                                                                               
app.use('/auth', authRoutes);
app.use('/artists', artistRoutes);
app.use('/albums', albumRoutes);
app.use('/playlists', playlistRoutes);

// eoute de test                                                                                                                                                                        
app.get('/', (req, res) => {
    res.json({ message: '✅ API REST Musicale active' });
});

// démarrage du serveur                                                                                                                                                                 
app.listen(PORT, () => {
    console.log(`✅ Serveur démarré sur http://localhost:${PORT}`);
});

export default app;