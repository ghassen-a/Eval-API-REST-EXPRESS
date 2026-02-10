// Controller Auth - Gère les requêtes HTTP pour l'authentification
// Appelle le service et retourne les réponses

import authService from "../services/authService.js";

class AuthController {
    // Route POST /auth/register
    async register(req, res) {
        try {
            // étape 1: récuperer les données de la requete
            const { email, password, name } = req.body;

            // étape 2 : vérifier que les champs requis sont présents
            if (!email || !password || !name) {
                return res.status(400).json({
                    message: 'Email, mot de passe et nom sont requis'
                });
            }

            // étape 3 : appeler le service pour créer l'utilisateur
            const user = await authService.register(email, password, name);

            // étape 4 : retourner la réponse avec le nouvel utilisateur
            res.status(201).json({
                message: 'Utilisateur créé avec succès',
                user
            });
        } catch (error) {
            // gestion des erreurs
            res.status(400).json({
                message: error.message
            });
        }
    }

    // route POST /auth/login                                                                                                                                                           
    async login(req, res) {
        try {
            // étape 1: récuperer les données de la requete                                                                                                                             
            const { email, password } = req.body;

            // étape 2 : vérifier que les champs requis sont présents                                                                                                                   
            if (!email || !password) {
                return res.status(400).json({
                    message: 'Email et mot de passe sont requis'
                });
            }

            // étape 3 : appeler le service pour authentifier l'utilisateur                                                                                                             
            const result = await authService.login(email, password);

            // étape 4 : retourner le token                                                                                                                                             
            res.status(200).json({
                message: 'Connexion réussie',
                token: result.token,
                user: result.user
            });
        } catch (error) {
            // gestion des erreurs                                                                                                                                                      
            res.status(401).json({
                message: error.message
            });
        }
    }
}

export default new AuthController(); 