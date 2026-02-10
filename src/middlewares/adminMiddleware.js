// Middleware Admin - vérifie que l'utilisateur a le rôle ADMIN                                                                                                                         
// À utiliser APRÈS authMiddleware                                                                                                                                                      

import userRepository from '../repositories/userRepository.js';

const adminMiddleware = async (req, res, next) => {
    try {
        // étape 1 : récupérer l'ID de l'utilisateur depuis le token (via authMiddleware)                                                                                                   
        const userId = req.auth.id;

        // étape 2 : récupérer l'utilisateur en base de données                                                                                                                             
        const user = await userRepository.findById(userId);

        // étape 3 : vérifier que c'est un ADMIN                                                                                                                                            
        if (!user || user.role !== 'ADMIN') {
            return res.status(403).json({
                message: 'Accès réservé aux administrateurs'
            });
        }

        // étape 4 : continuer vers le contrôleur                                                                                                                                           
        next();
    } catch (error) {
        res.status(500).json({
            message: 'Erreur serveur'
        });
    }
};

export default adminMiddleware;