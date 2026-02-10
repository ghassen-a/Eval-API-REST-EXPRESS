// Service Playlist - Logique métier pour les playlists                                                                                                                                 
// Utilise le repository pour accéder à la BDD                                                                                                                                          

import playlistRepository from '../repositories/playlistRepository.js';
import albumRepository from '../repositories/albumRepository.js';

class PlaylistService {
    // Récupérer les playlists de l'utilisateur connecté                                                                                                                                  
    async getMyPlaylists(userId) {
        return await playlistRepository.findByUserId(userId);
    }

    // Récupérer une playlist par ID                                                                                                                                                      
    async getPlaylistById(id) {
        const playlist = await playlistRepository.findById(id);
        if (!playlist) {
            throw new Error('Playlist non trouvée');
        }
        return playlist;
    }

    // Créer une nouvelle playlist                                                                                                                                                        
    async createPlaylist(name, userId) {
        if (!name) {
            throw new Error('Le nom de la playlist est requis');
        }
        return await playlistRepository.create(name, '', userId);
    }

    // Modifier une playlist                                                                                                                                                              
    async updatePlaylist(id, name, description, userId) {
        const playlist = await playlistRepository.findById(id);
        if (!playlist) {
            throw new Error('Playlist non trouvée');
        }
        if (playlist.userId !== userId) {
            throw new Error('Vous ne pouvez modifier que vos propres playlists');
        }
        if (!name) {
            throw new Error('Le nom de la playlist est requis');
        }
        return await playlistRepository.update(id, name, description);
    }

    // Supprimer une playlist                                                                                                                                                             
    async deletePlaylist(id, userId) {
        const playlist = await playlistRepository.findById(id);
        if (!playlist) {
            throw new Error('Playlist non trouvée');
        }
        if (playlist.userId !== userId) {
            throw new Error('Vous ne pouvez supprimer que vos propres playlists');
        }
        return await playlistRepository.delete(id);
    }

    // Ajouter un album à une playlist                                                                                                                                                    
    async addAlbumToPlaylist(playlistId, albumId, userId) {
        const playlist = await playlistRepository.findById(playlistId);
        if (!playlist) {
            throw new Error('Playlist non trouvée');
        }
        if (playlist.userId !== userId) {
            throw new Error('Vous ne pouvez modifier que vos propres playlists');
        }

        const album = await albumRepository.findById(albumId);
        if (!album) {
            throw new Error('Album non trouvé');
        }

        const alreadyExists = await playlistRepository.albumExists(playlistId, albumId);
        if (alreadyExists) {
            throw new Error('Cet album est déjà dans la playlist');
        }

        return await playlistRepository.addAlbum(playlistId, albumId);
    }

    // Retirer un album d'une playlist                                                                                                                                                    
    async removeAlbumFromPlaylist(playlistId, albumId, userId) {
        const playlist = await playlistRepository.findById(playlistId);
        if (!playlist) {
            throw new Error('Playlist non trouvée');
        }
        if (playlist.userId !== userId) {
            throw new Error('Vous ne pouvez modifier que vos propres playlists');
        }

        const alreadyExists = await playlistRepository.albumExists(playlistId, albumId);
        if (!alreadyExists) {
            throw new Error('Cet album n\'est pas dans la playlist');
        }

        return await playlistRepository.removeAlbum(playlistId, albumId);
    }
}

export default new PlaylistService();