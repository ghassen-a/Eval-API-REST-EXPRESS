// Repository Album - accès à la base de données pour les albums                                                                                                                        
// Les repositories sont les SEULS fichiers qui utilisent Prisma                                                                                                                        

import prisma from '../config/prisma.js';

class AlbumRepository {

    // on récupére tous les albums avec l'artiste                                                                                                                                           
    async findAll() {
        return await prisma.album.findMany({
            include: { artist: true }
        });
    }

    // on récupére un album par ID avec l'artiste      

    async findById(id) {
        return await prisma.album.findUnique({
            where: { id },
            include: { artist: true }
        });
    }

    // on récupére tous les albums d'un artiste     

    async findByArtistId(artistId) {
        return await prisma.album.findMany({
            where: { artistId },
            include: { artist: true }
        });
    }

    // on crée un nouvel album                                                                                                                                                              
    async create(title, description, releaseDate, coverUrl, artistId) {
        return await prisma.album.create({
            data: { title, description, releaseDate, coverUrl, artistId },
            include: { artist: true }
        });
    }

    // modifier un album                                                                                                                                                                  
    async update(id, title, description, releaseDate, coverUrl) {
        return await prisma.album.update({
            where: { id },
            data: { title, description, releaseDate, coverUrl },
            include: { artist: true }
        });
    }

    // Supprimer un album                                                                                                                                                                 
    async delete(id) {
        return await prisma.album.delete({
            where: { id }
        });
    }
}

export default new AlbumRepository();