// Controller Album - Gère les requêtes HTTP pour les albums                                                                                                                            
// Appelle le service et retourne les réponses                                                                                                                                          

import albumService from '../services/albumService.js';

class AlbumController {
    // GET /albums - Récupérer tous les albums                                                                                                                                            
    async getAllAlbums(req, res) {
        try {
            const albums = await albumService.getAllAlbums();
            res.status(200).json({
                message: 'Liste des albums',
                albums
            });
        } catch (error) {
            res.status(500).json({
                message: error.message
            });
        }
    }

    // GET /albums/:id - Récupérer un album par ID                                                                                                                                        
    async getAlbumById(req, res) {
        try {
            const { id } = req.params;
            const album = await albumService.getAlbumById(parseInt(id));
            res.status(200).json({
                message: "Détail de l'album",
                album
            });
        } catch (error) {
            res.status(404).json({
                message: error.message
            });
        }
    }

    // POST /albums - Créer un album (authentifié)                                                                                                                                        
    async createAlbum(req, res) {
        try {
            const { title, description, releaseDate, coverUrl, artistId } = req.body;
            const album = await albumService.createAlbum(title, description, releaseDate, coverUrl, artistId);
            res.status(201).json({
                message: 'Album créé avec succès',
                album
            });
        } catch (error) {
            res.status(400).json({
                message: error.message
            });
        }
    }

    // PUT /albums/:id - Modifier un album (authentifié)                                                                                                                                  
    async updateAlbum(req, res) {
        try {
            const { id } = req.params;
            const { title, description, releaseDate, coverUrl } = req.body;
            const album = await albumService.updateAlbum(parseInt(id), title, description, releaseDate, coverUrl);
            res.status(200).json({
                message: 'Album modifié avec succès',
                album
            });
        } catch (error) {
            res.status(400).json({
                message: error.message
            });
        }
    }

    // DELETE /albums/:id - Supprimer un album (admin)                                                                                                                                    
    async deleteAlbum(req, res) {
        try {
            const { id } = req.params;
            await albumService.deleteAlbum(parseInt(id));
            res.status(200).json({
                message: 'Album supprimé avec succès'
            });
        } catch (error) {
            res.status(404).json({
                message: error.message
            });
        }
    }
}

export default new AlbumController();