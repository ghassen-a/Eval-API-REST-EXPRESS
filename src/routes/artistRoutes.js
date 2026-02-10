// Routes Artist - Définit les endpoints pour les artistes                                                                                                                              
// GET /artists - public                                                                                                                                                                
// GET /artists/:id - public                                                                                                                                                            
// POST /artists - admin                                                                                                                                                                
// PUT /artists/:id - admin                                                                                                                                                             
// DELETE /artists/:id - admin                                                                                                                                                          

import express from 'express';
import artistController from '../controllers/artistController.js';
import authMiddleware from '../middlewares/authMiddleware.js';
import adminMiddleware from '../middlewares/adminMiddleware.js';

const router = express.Router();

// Routes publiques                                                                                                                                                                     
router.get('/', artistController.getAllArtists);
router.get('/:id', artistController.getArtistById);

// Routes admin (protégées)                                                                                                                                                             
router.post('/', authMiddleware, adminMiddleware, artistController.createArtist);
router.put('/:id', authMiddleware, adminMiddleware, artistController.updateArtist);
router.delete('/:id', authMiddleware, adminMiddleware, artistController.deleteArtist);

export default router;