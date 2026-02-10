// Repository User - Accès à la base de données pour les utilisateurs                                                                                                                   
// Les repositories sont les SEULS fichiers qui utilisent Prisma                                                                                                                        

import prisma from '../config/prisma.js';

class UserRepository {
    // Créer un nouvel utilisateur                                                                                                                                                        
    async create(email, name, password) {
        return await prisma.user.create({
            data: { email, name, password }
        });
    }

    // Trouver un utilisateur par email                                                                                                                                                   
    async findByEmail(email) {
        return await prisma.user.findUnique({
            where: { email }
        });
    }

    // Trouver un utilisateur par ID                                                                                                                                                      
    async findById(id) {
        return await prisma.user.findUnique({
            where: { id }
        });
    }
}

export default new UserRepository();