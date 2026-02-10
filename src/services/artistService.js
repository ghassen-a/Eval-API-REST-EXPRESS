// Service Artist - Logique métier pour les artistes                                                                                                                                    
// Utilise le repository pour accéder à la BDD                                                                                                                                          

import artistRepository from '../repositories/artistRepository.js';

class ArtistService {
    // on récupére tous les artistes                                                                                                                                                        
    async getAllArtists() {
        return await artistRepository.findAll();
    }

    // récupérer un artiste par ID                                                                                                                                                        
    async getArtistById(id) {
        const artist = await artistRepository.findById(id);
        if (!artist) {
            throw new Error('Artiste non trouvé');
        }
        return artist;
    }

    // on crée un nouvel artiste                                                                                                                                                            
    async createArtist(name, bio, photoUrl) {
        if (!name) {
            throw new Error('Le nom de l\'artiste est requis');
        }
        return await artistRepository.create(name, bio, photoUrl);
    }

    // on modifie un artiste                                                                                                                                                                
    async updateArtist(id, name, bio, photoUrl) {
        const artist = await artistRepository.findById(id);
        if (!artist) {
            throw new Error('Artiste non trouvé');
        }
        if (!name) {
            throw new Error('Le nom de l\'artiste est requis');
        }
        return await artistRepository.update(id, name, bio, photoUrl);
    }

    // on supprime un artiste                                                                                                                                                               
    async deleteArtist(id) {
        const artist = await artistRepository.findById(id);
        if (!artist) {
            throw new Error('Artiste non trouvé');
        }
        return await artistRepository.delete(id);
    }
}

export default new ArtistService();  