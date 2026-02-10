// Service Auth - Logique métier pour l'authentification
// Utilise bcrypt pour les mots de passe et JWT pour les tokens

import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import userRepository from '../repositories/userRepository.js';

class AuthService {
    // Inscription d'un nouvel utilisateur                                                                                                                                                
    async register(email, password, name) {
        // Étape 1 : Vérifier que l'utilisateur n'existe pas déjà                                                                                                                           
        const existingUser = await userRepository.findByEmail(email);
        if (existingUser) {
            throw new Error('Cet email est déjà utilisé');
        }

        // Étape 2 : Hasher le mot de passe
        const hashedPassword = await bcrypt.hash(password, 10);

        // Étape 3 : Créer l'utilisateur en base de données
        const newUser = await userRepository.create(email, name, hashedPassword);

        return {
            id: newUser.id,
            email: newUser.email,
            name: newUser.name,
            role: newUser.role
        };
    }

    // Connexion utilisateur
    async login(email, password) {
        // étape 1 : récuperer l'utilisateur par email
        const user = await userRepository.findByEmail(email);
        if (!user) {
            throw new Error('Email ou mot de passe incorrect');
        }

        // étape 2 : vérifier que le mot de passe correspond
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            throw new Error('Email ou mot de passe incorrect');
        }

        // étape 3 : Générer un JWT valide 24 heures
        const token = jwt.sign({ id: user.id, name: user.name, email: user.email }, process.env.JWT_SECRET, { expiresIn: '24h' });

        return {
            token,
            user: {
                id: user.id,
                email: user.email,
                name: user.name,
                role: user.role
            }
        };
    }
}

export default new AuthService();