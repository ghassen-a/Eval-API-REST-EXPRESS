# API REST - Gestion Musicale

## Description du projet

Cette API REST permet de gérer une plateforme musicale avec des utilisateurs, des artistes, des albums et des playlists. C'est une application Node.js construite avec **Express.js** comme framework web et **Prisma** comme ORM pour communiquer avec la base de données PostgreSQL.

## Technologies utilisées

- **Node.js** - Runtime JavaScript côté serveur
- **Express.js** - Framework web pour créer les routes et APIs
- **Prisma 6** - ORM pour gérer la base de données PostgreSQL
- **PostgreSQL** - Base de données relationnelle
- **bcrypt** - Hachage sécurisé des mots de passe
- **jsonwebtoken** - Gestion des tokens JWT pour l'authentification
- **multer** - Gestion du téléchargement de fichiers (images)
- **dotenv** - Variables d'environnement

## Installation et configuration

### Étape 1 : Préparation de l'environnement

D'abord, j'ai initialisé le projet Node.js et créé le fichier `package.json` :

```bash
npm init -y
```

Cela crée un fichier `package.json` qui contient les informations du projet et les dépendances nécessaires.

### Étape 2 : Installation des dépendances

Ensuite, j'ai installé les packages npm une par une :

```bash
npm install express              # Framework web
npm install @prisma/client@6     # Client Prisma pour accéder la BDD
npm install prisma@6             # Prisma CLI pour gérer les migrations
npm install dotenv               # Variables d'environnement
npm install bcrypt               # Hachage des mots de passe
npm install jsonwebtoken         # Tokens JWT pour l'authentification
npm install multer               # Upload de fichiers
```

### Étape 3 : Résolution des problèmes de permissions npm

Pendant l'installation, il y avait un problème de permissions avec le cache npm. Pour corriger cela, j'ai exécuté :

```bash
sudo chown -R 502:20 "/Users/GASS/.npm"
npm cache clean --force
```

Cela a permis de réinitialiser les permissions et nettoyer le cache npm.

### Étape 4 : Configuration de PostgreSQL sur la VM

La base de données PostgreSQL est hébergée sur une machine virtuelle Ubuntu (DevVM) accessible via l'adresse IP **192.168.64.5**.

**Installation et configuration sur la VM :**

**1. Installation de PostgreSQL**
```bash
sudo apt-get update
sudo apt-get install -y postgresql postgresql-contrib
```

**2. Configuration de l'écoute réseau**

J'ai modifié le fichier `/etc/postgresql/16/main/postgresql.conf` pour permettre à PostgreSQL d'écouter sur toutes les interfaces réseau :
```bash
listen_addresses = '0.0.0.0'
```

**3. Configuration de l'authentification**

J'ai modifié le fichier `/etc/postgresql/16/main/pg_hba.conf` pour permettre la connexion distante avec authentification par mot de passe :
```
host    all             all             0.0.0.0/0               md5
```

**4. Création de la base de données et de l'utilisateur**

J'ai connecté à PostgreSQL comme administrateur :
```bash
sudo -u postgres psql
```

Puis j'ai créé la base de données et l'utilisateur :
```sql
CREATE DATABASE music_eval;
CREATE USER ghassen WITH PASSWORD 'MusicEval';
GRANT ALL PRIVILEGES ON DATABASE music_eval TO ghassen;
GRANT ALL PRIVILEGES ON SCHEMA public TO ghassen;
```

**5. Redémarrage de PostgreSQL**
```bash
sudo systemctl restart postgresql
```

**6. Vérification de la connexion**

J'ai testé la connexion depuis mon Mac :
```bash
psql -h 192.168.64.5 -U ghassen -d music_eval
```

La connexion fonctionne correctement via SSL/TLS.

### Étape 5 : Création du schéma Prisma

J'ai créé le fichier `prisma/schema.prisma` qui définit la structure complète de la base de données avec 4 modèles et leurs relations.

**Modèles créés :**

**1. Modèle User**
- `id` : Identifiant unique auto-incrémenté
- `email` : Email unique de l'utilisateur
- `password` : Mot de passe haché
- `name` : Nom de l'utilisateur
- `role` : Rôle par défaut "USER"
- `playlists` : Relation avec les playlists créées par cet utilisateur (1:N)

**2. Modèle Artist**
- `id` : Identifiant unique auto-incrémenté
- `name` : Nom de l'artiste
- `bio` : Biographie (optionnelle)
- `photoUrl` : URL de la photo de profil (optionnelle)
- `albums` : Relation avec ses albums (1:N)

**3. Modèle Album**
- `id` : Identifiant unique auto-incrémenté
- `title` : Titre de l'album
- `description` : Description (optionnelle)
- `releaseDate` : Date de sortie
- `coverUrl` : URL de la couverture (optionnelle)
- `artistId` : Clé étrangère vers Artist
- `artist` : Relation vers l'artiste (avec suppression en cascade)
- `playlists` : Relation N:N avec les playlists via PlaylistAlbum

**4. Modèle Playlist**
- `id` : Identifiant unique auto-incrémenté
- `name` : Nom de la playlist
- `description` : Description (optionnelle)
- `userId` : Clé étrangère vers User
- `user` : Relation vers l'utilisateur propriétaire
- `albums` : Relation N:N avec les albums via PlaylistAlbum

**5. Modèle PlaylistAlbum** (table de jonction)
- `id` : Identifiant unique
- `playlistId` : Clé étrangère vers Playlist
- `albumId` : Clé étrangère vers Album
- `@@unique([playlistId, albumId])` : Garantit qu'un album ne peut pas être ajouté deux fois à la même playlist

**Relations implémentées :**
- Un **Artist** possède plusieurs **Album** (1:N) avec suppression en cascade
- Un **User** possède plusieurs **Playlist** (1:N) avec suppression en cascade
- Une **Playlist** peut contenir plusieurs **Album** et vice-versa (N:N) via la table PlaylistAlbum

### Étape 6 : Application du schéma avec Prisma Migrate

Après avoir configuré les permissions PostgreSQL pour l'utilisateur `ghassen`, j'ai créé et appliqué la migration :

```bash
npx prisma migrate dev --name init
```

Cette commande a :
1. Créé une migration SQL basée sur le schéma Prisma
2. Exécuté la migration sur la base de données PostgreSQL
3. Généré Prisma Client pour accéder à la base de données dans le code

**Résultat :**
- Les 5 tables ont été créées dans `music_eval` : `User`, `Artist`, `Album`, `Playlist`, `PlaylistAlbum`
- Les relations ont été établies avec les bonnes contraintes
- Les clés étrangères et les contraintes `UNIQUE` sont en place
- Prisma Client a été généré et est prêt à être utilisé

### Étape 7 : Restructuration du dossier Prisma

J'ai lu l'énoncé et j'ai remarqué que le dossier `prisma/` devait être **dans `src/`** et non à la racine du projet.

**Le problème :**
Quand j'ai exécuté `npx prisma init`, Prisma a créé le dossier `prisma/` à la racine par défaut. C'est la structure standard de Prisma, mais l'énoncé demandait une structure différente.

**La solution :**
J'ai déplacé le dossier `prisma/` ainsi que ses fichiers :

```bash
mkdir -p src/prisma
mv prisma/schema.prisma src/prisma/
mv prisma/migrations src/prisma/
rmdir prisma
```

**Reconfiguration de Prisma :**
J'ai mis à jour le fichier `prisma.config.ts` pour pointer vers les bons chemins :

```typescript
schema: "src/prisma/schema.prisma"        // Au lieu de "prisma/schema.prisma"
migrations: { path: "src/prisma/migrations" }  // Au lieu de "prisma/migrations"
```

**Résultat :**
La structure du projet suit maintenant l'énoncé exactement, avec `src/prisma/` contenant le schéma et les migrations.

### Étape 8 : Configuration des fichiers de base

J'ai créé les fichiers nécessaires pour que l'application fonctionne :

**1. `src/config/prisma.js`** - Connecte l'application à la base de données

**2. Modifications dans `package.json` :**
- Changé `"type"` en `"module"` pour utiliser la syntaxe moderne (import/export)
- Changé `"main"` en `"src/app.js"` pour indiquer où commence l'application
- Ajouté des scripts `dev` et `start` pour démarrer l'app facilement

**Résultat :** L'application démarre avec `npm run dev` et fonctionne correctement.

### Étape 9 : Implémentation de l'Authentification

L'authentification permet aux utilisateurs de s'inscrire et se connecter à l'API.

**Fichiers créés :**
- `src/repositories/userRepository.js` - Accès à la BDD pour les utilisateurs
- `src/services/authService.js` - Logique d'inscription et connexion
- `src/controllers/authController.js` - Gestion des requêtes HTTP
- `src/routes/authRoutes.js` - Routes `/auth/register` et `/auth/login`
- `src/middlewares/authMiddleware.js` - Vérifie le JWT dans les requêtes
- `src/middlewares/adminMiddleware.js` - Vérifie le rôle ADMIN

**Fonctionnement :**

**1. Inscription** (`POST /auth/register`)
- L'utilisateur envoie email, mot de passe et nom
- Le mot de passe est haché avec bcrypt avant d'être stocké
- L'utilisateur est créé en base de données

**2. Connexion** (`POST /auth/login`)
- L'utilisateur envoie email et mot de passe
- Le service récupère l'utilisateur et vérifie le mot de passe
- Si valide, un token JWT est généré (valide 24 heures)
- Le token contient : id, name, email

**3. Routes protégées**
- Le middleware authMiddleware vérifie le token dans l'en-tête `Authorization: Bearer <token>`
- Si le token est valide, la requête est autorisée
- Le middleware adminMiddleware vérifie en plus que l'utilisateur a le rôle ADMIN

### Étape 10 : Implémentation des Artistes (CRUD)

Gestion complète des artistes avec validation et protection par rôle ADMIN.

**Fichiers créés :**
- `src/repositories/artistRepository.js` - Opérations CRUD pour les artistes
- `src/services/artistService.js` - Logique métier des artistes
- `src/controllers/artistController.js` - Gestion des requêtes HTTP
- `src/routes/artistRoutes.js` - Routes CRUD protégées

**Endpoints :**
- `GET /artists` - Récupère tous les artistes (public)
- `GET /artists/:id` - Récupère un artiste avec ses albums (public)
- `POST /artists` - Crée un artiste (authentifié + admin)
- `PUT /artists/:id` - Modifie un artiste (authentifié + admin)
- `DELETE /artists/:id` - Supprime un artiste (authentifié + admin)

### Étape 11 : Implémentation des Albums (CRUD)

Gestion des albums liés aux artistes avec validation des références.

**Fichiers créés :**
- `src/repositories/albumRepository.js` - Opérations CRUD pour les albums
- `src/services/albumService.js` - Logique métier des albums
- `src/controllers/albumController.js` - Gestion des requêtes HTTP
- `src/routes/albumRoutes.js` - Routes CRUD protégées

**Endpoints :**
- `GET /albums` - Récupère tous les albums avec infos artiste (public)
- `GET /albums/:id` - Récupère un album avec ses détails (public)
- `POST /albums` - Crée un album (authentifié)
- `PUT /albums/:id` - Modifie un album (authentifié)
- `DELETE /albums/:id` - Supprime un album (authentifié + admin)

### Étape 12 : Implémentation des Playlists (CRUD avec relation N:N)

Gestion avancée des playlists avec relation many-to-many aux albums.

**Fichiers créés :**
- `src/repositories/playlistRepository.js` - Opérations CRUD et gestion N:N
- `src/services/playlistService.js` - Logique métier et validations
- `src/controllers/playlistController.js` - Gestion des requêtes HTTP
- `src/routes/playlistRoutes.js` - Routes CRUD protégées

**Fonctionnalités :**
- Chaque utilisateur ne peut gérer que ses propres playlists
- Empêche l'ajout du même album deux fois à la même playlist
- Suppression en cascade des albums quand une playlist est supprimée

**Endpoints :**
- `GET /playlists/me` - Récupère toutes les playlists de l'utilisateur (authentifié)
- `GET /playlists/:id` - Récupère une playlist avec ses albums (authentifié)
- `POST /playlists` - Crée une nouvelle playlist (authentifié)
- `PUT /playlists/:id` - Modifie une playlist (authentifié, propriétaire)
- `DELETE /playlists/:id` - Supprime une playlist (authentifié, propriétaire)
- `POST /playlists/:id/albums` - Ajoute un album à une playlist (authentifié, propriétaire)
- `DELETE /playlists/:id/albums/:albumId` - Retire un album d'une playlist (authentifié, propriétaire)

## Tests avec Postman

### Installation rapide

1. **Cloner ou ouvrir le projet :**
```bash
cd /Users/GASS/Documents/Projets/Evaluation\ Final\ -\ API\ REST\ -\ Express/Eval-API\ REST-EXPRESS
```

2. **Installer les dépendances :**
```bash
npm install
```

3. **Configurer les variables d'environnement :**
Copier `.env.example` vers `.env` et modifier les valeurs si nécessaire :
```bash
cp .env.example .env
```

4. **Démarrer l'API :**
```bash
npm run dev
```

L'API démarre sur `http://localhost:3000`

### Procédure de test complète

#### 1. Authentification

**1.1 - Inscription d'un nouvel utilisateur**

```
POST http://localhost:3000/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe"
}
```

**Réponse (201) :**
```json
{
  "message": "Utilisateur créé avec succès",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "name": "John Doe",
    "role": "USER"
  }
}
```

**1.2 - Connexion**

```
POST http://localhost:3000/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Réponse (200) :**
```json
{
  "message": "Connexion réussie",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "name": "John Doe",
    "role": "USER"
  }
}
```

⚠️ **Important** : Copier le `token` et l'ajouter dans les en-têtes de toutes les requêtes authentifiées sous la forme :
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

#### 2. Gestion des Artistes

**2.1 - Récupérer tous les artistes**

```
GET http://localhost:3000/artists
```

**Réponse (200) :**
```json
[
  {
    "id": 1,
    "name": "Justice",
    "bio": "Groupe français de musique électronique",
    "photoUrl": null,
    "albums": [
      {
        "id": 1,
        "title": "†",
        "releaseDate": "2007-06-19T00:00:00Z"
      }
    ]
  },
  {
    "id": 2,
    "name": "Uffie",
    "bio": "Chanteuse américaine de synthpop",
    "photoUrl": null,
    "albums": []
  }
]
```

**2.2 - Récupérer un artiste spécifique**

```
GET http://localhost:3000/artists/1
```

**2.3 - Créer un artiste (admin uniquement)**

```
POST http://localhost:3000/artists
Content-Type: application/json
Authorization: Bearer [TOKEN]

{
  "name": "Daft Punk",
  "bio": "Duo français de musique électronique",
  "photoUrl": "https://example.com/daftpunk.jpg"
}
```

**Réponse (201) :**
```json
{
  "message": "Artiste créé avec succès",
  "artist": {
    "id": 6,
    "name": "Daft Punk",
    "bio": "Duo français de musique électronique",
    "photoUrl": "https://example.com/daftpunk.jpg"
  }
}
```

**2.4 - Modifier un artiste (admin uniquement)**

```
PUT http://localhost:3000/artists/1
Content-Type: application/json
Authorization: Bearer [TOKEN]

{
  "name": "Justice",
  "bio": "Groupe français fondé en 2003",
  "photoUrl": "https://example.com/justice.jpg"
}
```

**2.5 - Supprimer un artiste (admin uniquement)**

```
DELETE http://localhost:3000/artists/1
Authorization: Bearer [TOKEN]
```

#### 3. Gestion des Albums

**3.1 - Récupérer tous les albums**

```
GET http://localhost:3000/albums
```

**Réponse (200) :**
```json
[
  {
    "id": 1,
    "title": "†",
    "description": "Debut album de Justice",
    "releaseDate": "2007-06-19T00:00:00Z",
    "coverUrl": null,
    "artistId": 1,
    "artist": {
      "id": 1,
      "name": "Justice"
    }
  }
]
```

**3.2 - Récupérer un album spécifique**

```
GET http://localhost:3000/albums/1
```

**3.3 - Créer un album (authentifié)**

```
POST http://localhost:3000/albums
Content-Type: application/json
Authorization: Bearer [TOKEN]

{
  "title": "Cross",
  "description": "Deuxième album de Justice",
  "releaseDate": "2011-06-20T00:00:00Z",
  "coverUrl": "https://example.com/cross.jpg",
  "artistId": 1
}
```

**Réponse (201) :**
```json
{
  "message": "Album créé avec succès",
  "album": {
    "id": 10,
    "title": "Cross",
    "description": "Deuxième album de Justice",
    "releaseDate": "2011-06-20T00:00:00Z",
    "coverUrl": "https://example.com/cross.jpg",
    "artistId": 1
  }
}
```

**3.4 - Modifier un album (authentifié)**

```
PUT http://localhost:3000/albums/1
Content-Type: application/json
Authorization: Bearer [TOKEN]

{
  "title": "† (Remaster)",
  "description": "Version remastérisée"
}
```

**3.5 - Supprimer un album (admin uniquement)**

```
DELETE http://localhost:3000/albums/1
Authorization: Bearer [TOKEN]
```

#### 4. Gestion des Playlists

**4.1 - Récupérer mes playlists (authentifié)**

```
GET http://localhost:3000/playlists/me
Authorization: Bearer [TOKEN]
```

**Réponse (200) :**
```json
[
  {
    "id": 1,
    "name": "Ma playlist électronique",
    "description": "Mes meilleurs morceaux électro",
    "userId": 1,
    "albums": [
      {
        "id": 1,
        "title": "†",
        "releaseDate": "2007-06-19T00:00:00Z",
        "artist": {
          "id": 1,
          "name": "Justice"
        }
      }
    ]
  }
]
```

**4.2 - Créer une playlist (authentifié)**

```
POST http://localhost:3000/playlists
Content-Type: application/json
Authorization: Bearer [TOKEN]

{
  "name": "EDM Favorites",
  "description": "Mes musiques électroniques préférées"
}
```

**Réponse (201) :**
```json
{
  "message": "Playlist créée avec succès",
  "playlist": {
    "id": 2,
    "name": "EDM Favorites",
    "description": "Mes musiques électroniques préférées",
    "userId": 1
  }
}
```

**4.3 - Récupérer une playlist spécifique (authentifié)**

```
GET http://localhost:3000/playlists/1
Authorization: Bearer [TOKEN]
```

**4.4 - Modifier une playlist (propriétaire)**

```
PUT http://localhost:3000/playlists/1
Content-Type: application/json
Authorization: Bearer [TOKEN]

{
  "name": "EDM Favorites 2024",
  "description": "Mes musiques électroniques préférées - Mise à jour"
}
```

**4.5 - Ajouter un album à une playlist (propriétaire)**

```
POST http://localhost:3000/playlists/1/albums
Content-Type: application/json
Authorization: Bearer [TOKEN]

{
  "albumId": 2
}
```

**Réponse (200) :**
```json
{
  "message": "Album ajouté à la playlist",
  "playlist": {
    "id": 1,
    "name": "EDM Favorites",
    "albums": [
      {
        "id": 1,
        "title": "†"
      },
      {
        "id": 2,
        "title": "Sirens EP"
      }
    ]
  }
}
```

**4.6 - Retirer un album d'une playlist (propriétaire)**

```
DELETE http://localhost:3000/playlists/1/albums/2
Authorization: Bearer [TOKEN]
```

**4.7 - Supprimer une playlist (propriétaire)**

```
DELETE http://localhost:3000/playlists/1
Authorization: Bearer [TOKEN]
```

### Gestion des Erreurs

**Erreur d'authentification (401) :**
```json
{
  "message": "Token invalide ou expiré"
}
```

**Erreur de permissions (403) :**
```json
{
  "message": "Accès refusé - Rôle ADMIN requis"
}
```

**Erreur de validation (400) :**
```json
{
  "message": "Email, mot de passe et nom sont requis"
}
```

**Ressource non trouvée (404) :**
```json
{
  "message": "Playlist non trouvée"
}
```

## Structure du projet

Le projet est organisé selon l'architecture demandée :

```
Eval-API REST-EXPRESS/
├── src/
│   ├── prisma/
│   │   ├── schema.prisma                - Schéma des modèles et relations
│   │   └── migrations/                  - Fichiers de migration
│   ├── config/
│   │   └── prisma.js                    - Configuration unique de Prisma Client
│   ├── routes/
│   │   ├── authRoutes.js                - Routes d'authentification
│   │   ├── artistRoutes.js              - Routes des artistes
│   │   ├── albumRoutes.js               - Routes des albums
│   │   └── playlistRoutes.js            - Routes des playlists
│   ├── controllers/
│   │   ├── authController.js            - Logique requêtes authentification
│   │   ├── artistController.js          - Logique requêtes artistes
│   │   ├── albumController.js           - Logique requêtes albums
│   │   └── playlistController.js        - Logique requêtes playlists
│   ├── services/
│   │   ├── authService.js               - Logique métier authentification
│   │   ├── artistService.js             - Logique métier artistes
│   │   ├── albumService.js              - Logique métier albums
│   │   └── playlistService.js           - Logique métier playlists
│   ├── repositories/
│   │   ├── userRepository.js            - Accès BDD utilisateurs
│   │   ├── artistRepository.js          - Accès BDD artistes
│   │   ├── albumRepository.js           - Accès BDD albums
│   │   └── playlistRepository.js        - Accès BDD playlists
│   ├── middlewares/
│   │   ├── authMiddleware.js            - Vérification JWT
│   │   └── adminMiddleware.js           - Vérification rôle ADMIN
│   ├── uploads/                         - Fichiers uploadés (préparation)
│   └── app.js                           - Point d'entrée Express
├── prisma.config.ts                     - Configuration Prisma
├── package.json                         - Dépendances du projet
├── .env                                 - Variables d'environnement
├── .env.example                         - Template des variables
└── README.md                            - Documentation
```

**Architecture utilisée :**
- **Routes** : Définissent les chemins et les middlewares
- **Controllers** : Gèrent les requêtes HTTP et répondent avec les bonnes données
- **Services** : Contiennent la logique métier et les règles de validation
- **Repositories** : Accèdent à la base de données via Prisma (seuls fichiers qui touchent Prisma)
- **Middlewares** : Gèrent l'authentification JWT, les uploads de fichiers, etc.

