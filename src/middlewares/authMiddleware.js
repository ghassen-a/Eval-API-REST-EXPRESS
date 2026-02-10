// Middleware Auth - vérifie le JWT dans les requêtes
// extrait et valide le token depuis l'en-tête Authorization

import jwt from 'jsonwebtoken';

const authMiddleware = (req, res, next) => {
    try {
        // étape 1 : récupérer l'en-tête Authorization                                                                                                                                      
        const authHeader = req.headers.authorization;

        // étape 2 : vérifier que l'en-tête existe                                                                                                                                          
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                message: 'Token manquant ou format invalide'
            });
        }

        // étape 3 : extraire le token (après "Bearer ")                                                                                                                                    
        const token = authHeader.split(' ')[1];

        // étape 4 : vérifier et décoder le token                                                                                                                                           
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET);

        // étape 5 : ajouter les infos du token à la requête                                                                                                                                
        req.auth = {
            id: decodedToken.id,
            email: decodedToken.email,
            name: decodedToken.name
        };

        // étape 6 : continuer vers le contrôleur                                                                                                                                           
        next();
    } catch (error) {                                                                                                                               
        res.status(401).json({
            message: 'Token invalide ou expiré'
        });
    }
};

export default authMiddleware; 