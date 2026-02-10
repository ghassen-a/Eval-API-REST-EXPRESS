// Routes Playlist - Définit les endpoints pour les playlists                                                                                                                           
// POST /playlists - authentifié                                                                                                                                                        
// GET /playlists/me - authentifié                                                                                                                                                      
// GET /playlists/:id - public                                                                                                                                                          
// PUT /playlists/:id - propriétaire                                                                                                                                                    
// DELETE /playlists/:id - propriétaire                                                                                                                                                 
// POST /playlists/:id/albums - propriétaire                                                                                                                                            
// DELETE /playlists/:id/albums/:albumId - propriétaire                                                                                                                                 

import express from 'express';
import playlistController from '../controllers/playlistController.js';
import authMiddleware from '../middlewares/authMiddleware.js';

const router = express.Router();

// Route publique                                                                                                                                                                       
router.get('/:id', playlistController.getPlaylistById);

// Routes authentifiées                                                                                                                                                                 
router.post('/', authMiddleware, playlistController.createPlaylist);
router.get('/me', authMiddleware, playlistController.getMyPlaylists);
router.put('/:id', authMiddleware, playlistController.updatePlaylist);
router.delete('/:id', authMiddleware, playlistController.deletePlaylist);

// Routes pour gérer les albums dans les playlists                                                                                                                                      
router.post('/:id/albums', authMiddleware, playlistController.addAlbumToPlaylist);
router.delete('/:id/albums/:albumId', authMiddleware, playlistController.removeAlbumFromPlaylist);

export default router;