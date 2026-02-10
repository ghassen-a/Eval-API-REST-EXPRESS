// Repository Artist - accès à la base de données pour les artistes                                                                                                                     
// Les repositories sont les SEULS fichiers qui utilisent Prisma                                                                                                                        

import prisma from '../config/prisma.js';

class ArtistRepository {
    // récupérer tous les artistes                                                                                                                                                        
    async findAll() {
        return await prisma.artist.findMany({
            include: { albums: true }
        });
    }

    // récupérer un artiste par ID avec ses albums                                                                                                                                        
    async findById(id) {
        return await prisma.artist.findUnique({
            where: { id },
            include: { albums: true }
        });
    }

    // créer un nouvel artiste                                                                                                                                                            
    async create(name, bio, photoUrl) {
        return await prisma.artist.create({
            data: { name, bio, photoUrl }
        });
    }

    // modifier un artiste                                                                                                                                                                
    async update(id, name, bio, photoUrl) {
        return await prisma.artist.update({
            where: { id },
            data: { name, bio, photoUrl }
        });
    }

    // supprimer un artiste                                                                                                                                                               
    async delete(id) {
        return await prisma.artist.delete({
            where: { id }
        });
    }
}

export default new ArtistRepository();