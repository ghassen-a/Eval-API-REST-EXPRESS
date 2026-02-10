// Repository Playlist - Accès à la base de données pour les playlists                                                                                                                  
// Gère aussi la relation N:N avec les albums                                                                                                                                           

import prisma from '../config/prisma.js';

class PlaylistRepository {
    // Récupérer toutes les playlists d'un utilisateur                                                                                                                                    
    async findByUserId(userId) {
        return await prisma.playlist.findMany({
            where: { userId },
            include: { albums: { include: { album: true } } }
        });
    }

    // Récupérer une playlist par ID avec ses albums                                                                                                                                      
    async findById(id) {
        return await prisma.playlist.findUnique({
            where: { id },
            include: { albums: { include: { album: true } } }
        });
    }

    // Créer une nouvelle playlist                                                                                                                                                        
    async create(name, description, userId) {
        return await prisma.playlist.create({
            data: { name, description, userId },
            include: { albums: { include: { album: true } } }
        });
    }

    // Modifier une playlist                                                                                                                                                              
    async update(id, name, description) {
        return await prisma.playlist.update({
            where: { id },
            data: { name, description },
            include: { albums: { include: { album: true } } }
        });
    }

    // Supprimer une playlist                                                                                                                                                             
    async delete(id) {
        return await prisma.playlist.delete({
            where: { id }
        });
    }

    // Ajouter un album à une playlist                                                                                                                                                    
    async addAlbum(playlistId, albumId) {
        return await prisma.playlistAlbum.create({
            data: { playlistId, albumId }
        });
    }

    // Retirer un album d'une playlist                                                                                                                                                    
    async removeAlbum(playlistId, albumId) {
        return await prisma.playlistAlbum.delete({
            where: {
                playlistId_albumId: { playlistId, albumId }
            }
        });
    }

    // Vérifier si un album est déjà dans la playlist                                                                                                                                     
    async albumExists(playlistId, albumId) {
        const exists = await prisma.playlistAlbum.findUnique({
            where: {
                playlistId_albumId: { playlistId, albumId }
            }
        });
        return exists !== null;
    }
}

export default new PlaylistRepository();