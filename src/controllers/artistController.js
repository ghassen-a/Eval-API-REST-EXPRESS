// Controller Artist - Gère les requêtes HTTP pour les artistes                                                                                                                         
// Appelle le service et retourne les réponses                                                                                                                                          

import artistService from '../services/artistService.js';

class ArtistController {
    // GET /artists - Récupérer tous les artistes                                                                                                                                         
    async getAllArtists(req, res) {
        try {
            const artists = await artistService.getAllArtists();
            res.status(200).json({
                message: 'Liste des artistes',
                artists
            });
        } catch (error) {
            res.status(500).json({
                message: error.message
            });
        }
    }

    // GET /artists/:id - Récupérer un artiste par ID                                                                                                                                     
    async getArtistById(req, res) {
        try {
            const { id } = req.params;
            const artist = await artistService.getArtistById(parseInt(id));
            res.status(200).json({
                message: 'Détail de l\'artiste',
                artist
            });
        } catch (error) {
            res.status(404).json({
                message: error.message
            });
        }
    }

    // POST /artists - Créer un artiste (admin)                                                                                                                                           
    async createArtist(req, res) {
        try {
            const { name, bio, photoUrl } = req.body;
            const artist = await artistService.createArtist(name, bio, photoUrl);
            res.status(201).json({
                message: 'Artiste créé avec succès',
                artist
            });
        } catch (error) {
            res.status(400).json({
                message: error.message
            });
        }
    }

    // PUT /artists/:id - Modifier un artiste (admin)                                                                                                                                     
    async updateArtist(req, res) {
        try {
            const { id } = req.params;
            const { name, bio, photoUrl } = req.body;
            const artist = await artistService.updateArtist(parseInt(id), name, bio, photoUrl);
            res.status(200).json({
                message: 'Artiste modifié avec succès',
                artist
            });
        } catch (error) {
            res.status(400).json({
                message: error.message
            });
        }
    }

    // DELETE /artists/:id - Supprimer un artiste (admin)                                                                                                                                 
    async deleteArtist(req, res) {
        try {
            const { id } = req.params;
            await artistService.deleteArtist(parseInt(id));
            res.status(200).json({
                message: 'Artiste supprimé avec succès'
            });
        } catch (error) {
            res.status(404).json({
                message: error.message
            });
        }
    }
}

export default new ArtistController();