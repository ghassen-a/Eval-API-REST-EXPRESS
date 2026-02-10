// Routes Album - Définit les endpoints pour les albums                                                                                                                                 
// GET /albums - public                                                                                                                                                                 
// GET /albums/:id - public                                                                                                                                                             
// POST /albums - authentifié                                                                                                                                                           
// PUT /albums/:id - authentifié                                                                                                                                                        
// DELETE /albums/:id - admin                                                                                                                                                           

import express from 'express';
import albumController from '../controllers/albumController.js';
import authMiddleware from '../middlewares/authMiddleware.js';
import adminMiddleware from '../middlewares/adminMiddleware.js';

const router = express.Router();

// Routes publiques                                                                                                                                                                     
router.get('/', albumController.getAllAlbums);
router.get('/:id', albumController.getAlbumById);

// Routes authentifiées                                                                                                                                                                 
router.post('/', authMiddleware, albumController.createAlbum);
router.put('/:id', authMiddleware, albumController.updateAlbum);

// Route admin                                                                                                                                                                          
router.delete('/:id', authMiddleware, adminMiddleware, albumController.deleteAlbum);

export default router;