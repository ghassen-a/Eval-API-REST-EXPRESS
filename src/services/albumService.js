// Service Album - Logique métier pour les albums                                                                                                                                       
// Utilise le repository pour accéder à la BDD                                                                                                                                          

import albumRepository from '../repositories/albumRepository.js';
import artistRepository from '../repositories/artistRepository.js';

class AlbumService {


    // pour récupérer les albums                                                                                                                                                          
    async getAllAlbums() {
        return await albumRepository.findAll();
    }

    // on récupére un album par ID                                                                                                                                                          
    async getAlbumById(id) {
        const album = await albumRepository.findById(id);
        if (!album) {
            throw new Error('Album non trouvé');
        }
        return album;
    }

    // on crée un nouvel album                                                                                                                                                              
    async createAlbum(title, description, releaseDate, coverUrl, artistId) {
        if (!title) {
            throw new Error('Le titre de l\'album est requis');
        }
        if (!artistId) {
            throw new Error('L\'ID de l\'artiste est requis');
        }

        // vérification que l'artiste existe                                                                                                                                                    
        const artist = await artistRepository.findById(artistId);
        if (!artist) {
            throw new Error('Artiste non trouvé');
        }

        return await albumRepository.create(title, description, releaseDate, coverUrl, artistId);
    }

    // modification d'un album                                                                                                                                                                  
    async updateAlbum(id, title, description, releaseDate, coverUrl) {
        const album = await albumRepository.findById(id);
        if (!album) {
            throw new Error('Album non trouvé');
        }
        if (!title) {
            throw new Error('Le titre de l\'album est requis');
        }

        return await albumRepository.update(id, title, description, releaseDate, coverUrl);
    }

    // suppression d'un album                                                                                                                                                                 
    async deleteAlbum(id) {
        const album = await albumRepository.findById(id);
        if (!album) {
            throw new Error('Album non trouvé');
        }
        return await albumRepository.delete(id);
    }
}

export default new AlbumService();