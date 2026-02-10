// Routes Auth - définit les endpoints d'authentification                                                                                                                               
// POST /auth/register - Inscription                                                                                                                                                    
// POST /auth/login - Connexion                                                                                                                                                         

import express from 'express';
import authController from '../controllers/authController.js';

const router = express.Router();

// route d'inscription                                                                                                                                                                  
router.post('/register', authController.register);

// route de connexion                                                                                                                                                                   
router.post('/login', authController.login);

export default router;