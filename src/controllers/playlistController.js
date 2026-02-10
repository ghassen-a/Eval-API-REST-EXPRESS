// Controller Playlist - Gère les requêtes HTTP pour les playlists                                                                                                                      
// Appelle le service et retourne les réponses                                                                                                                                          

import playlistService from '../services/playlistService.js';

class PlaylistController {
    // POST /playlists - Créer une playlist (authentifié)                                                                                                                                 
    async createPlaylist(req, res) {
        try {
            const { name } = req.body;
            const userId = req.auth.id;

            if (!name) {
                return res.status(400).json({
                    message: 'Le nom de la playlist est requis'
                });
            }

            const playlist = await playlistService.createPlaylist(name, userId);
            res.status(201).json({
                message: 'Playlist créée avec succès',
                playlist
            });
        } catch (error) {
            res.status(400).json({
                message: error.message
            });
        }
    }

    // GET /playlists/me - Mes playlists (authentifié)                                                                                                                                    
    async getMyPlaylists(req, res) {
        try {
            const userId = req.auth.id;
            const playlists = await playlistService.getMyPlaylists(userId);
            res.status(200).json({
                message: 'Mes playlists',
                playlists
            });
        } catch (error) {
            res.status(500).json({
                message: error.message
            });
        }
    }

    // GET /playlists/:id - Détail d'une playlist (public)                                                                                                                                
    async getPlaylistById(req, res) {
        try {
            const { id } = req.params;
            const playlist = await playlistService.getPlaylistById(parseInt(id));
            res.status(200).json({
                message: 'Détail de la playlist',
                playlist
            });
        } catch (error) {
            res.status(404).json({
                message: error.message
            });
        }
    }

    // PUT /playlists/:id - Modifier une playlist (propriétaire)                                                                                                                          
    async updatePlaylist(req, res) {
        try {
            const { id } = req.params;
            const { name, description } = req.body;
            const userId = req.auth.id;

            if (!name) {
                return res.status(400).json({
                    message: 'Le nom de la playlist est requis'
                });
            }

            const playlist = await playlistService.updatePlaylist(parseInt(id), name, description, userId);
            res.status(200).json({
                message: 'Playlist modifiée avec succès',
                playlist
            });
        } catch (error) {
            res.status(400).json({
                message: error.message
            });
        }
    }

    // DELETE /playlists/:id - Supprimer une playlist (propriétaire)                                                                                                                      
    async deletePlaylist(req, res) {
        try {
            const { id } = req.params;
            const userId = req.auth.id;
            await playlistService.deletePlaylist(parseInt(id), userId);
            res.status(200).json({
                message: 'Playlist supprimée avec succès'
            });
        } catch (error) {
            res.status(400).json({
                message: error.message
            });
        }
    }

    // POST /playlists/:id/albums - Ajouter un album (propriétaire)                                                                                                                       
    async addAlbumToPlaylist(req, res) {
        try {
            const { id } = req.params;
            const { albumId } = req.body;
            const userId = req.auth.id;

            if (!albumId) {
                return res.status(400).json({
                    message: 'L\'ID de l\'album est requis'
                });
            }

            await playlistService.addAlbumToPlaylist(parseInt(id), albumId, userId);
            const playlist = await playlistService.getPlaylistById(parseInt(id));
            res.status(201).json({
                message: 'Album ajouté à la playlist',
                playlist
            });
        } catch (error) {
            res.status(400).json({
                message: error.message
            });
        }
    }

    // DELETE /playlists/:id/albums/:albumId - Retirer un album (propriétaire)                                                                                                            
    async removeAlbumFromPlaylist(req, res) {
        try {
            const { id, albumId } = req.params;
            const userId = req.auth.id;

            await playlistService.removeAlbumFromPlaylist(parseInt(id), parseInt(albumId), userId);
            const playlist = await playlistService.getPlaylistById(parseInt(id));
            res.status(200).json({
                message: 'Album retiré de la playlist',
                playlist
            });
        } catch (error) {
            res.status(400).json({
                message: error.message
            });
        }
    }
}

export default new PlaylistController();