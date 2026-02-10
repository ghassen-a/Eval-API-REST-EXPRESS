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

**Tests avec Postman :**

Dans Postman :
1. `POST` http://localhost:3000/auth/register
   - Body (JSON) : `{"email":"test@example.com","password":"password123","name":"Test User"}`
   - Réponse : utilisateur créé

2. `POST` http://localhost:3000/auth/login
   - Body (JSON) : `{"email":"test@example.com","password":"password123"}`
   - Réponse : token JWT valide

## Structure du projet

Le projet est organisé selon l'architecture demandée :

```
Eval-API REST-EXPRESS/
├── src/
│   ├── prisma/
│   │   ├── schema.prisma        - Schéma des modèles et relations
│   │   └── migrations/          - Fichiers de migration
│   ├── config/
│   │   └── prisma.js            - Configuration unique de Prisma Client
│   ├── routes/                  - Définition des routes API
│   ├── controllers/             - Logique des requêtes HTTP
│   ├── services/                - Logique métier
│   ├── repositories/            - Accès à la base de données via Prisma
│   ├── middlewares/             - Middlewares (JWT, authentification, Multer)
│   ├── uploads/                 - Fichiers uploadés (images)
│   └── app.js                   - Point d'entrée de l'application
├── prisma.config.ts            - Configuration Prisma
├── package.json                - Dépendances du projet
├── .env                        - Variables d'environnement (connexion BDD)
└── README.md                   - Documentation
```

**Architecture utilisée :**
- **Routes** : Définissent les chemins et les middlewares
- **Controllers** : Gèrent les requêtes HTTP et répondent avec les bonnes données
- **Services** : Contiennent la logique métier et les règles de validation
- **Repositories** : Accèdent à la base de données via Prisma (seuls fichiers qui touchent Prisma)
- **Middlewares** : Gèrent l'authentification JWT, les uploads de fichiers, etc.

## Prochaines étapes

1. Configurer la base de données PostgreSQL dans le fichier `.env`
2. Initialiser Prisma et créer le schéma des modèles
3. Implémenter l'authentification (register, login avec JWT)
4. Créer les routes CRUD pour les artistes
5. Créer les routes CRUD pour les albums
6. Implémenter la gestion des playlists
7. Ajouter les middlewares de sécurité et validation
8. Tester l'API

## Fichiers principaux créés

- `package.json` - Dépendances du projet
- `src/prisma/schema.prisma` - Schéma de la base de données avec modèles et relations
- `src/prisma/migrations/` - Fichiers de migration de la base de données
- `src/config/prisma.js` - Configuration unique de Prisma Client
- `src/app.js` - Point d'entrée de l'application Express
- `.env` - Variables d'environnement (connexion PostgreSQL)
- `prisma.config.ts` - Configuration Prisma
