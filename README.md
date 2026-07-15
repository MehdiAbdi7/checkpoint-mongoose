# Checkpoint Mongoose

Projet réalisé dans le cadre du parcours GoMyCode : manipulation et gestion d'une base de données MongoDB avec Mongoose, exposée via une API REST Express.

## Stack technique

- **Node.js** (ESM — `import`/`export`)
- **Express 5**
- **Mongoose 9**
- **MongoDB Atlas**
- **Nodemon** (rechargement automatique en dev)
- **Helmet** + **express-rate-limit** (sécurité de base)

## Structure du projet

```
checkpoint-mongoose/
├── config/
│   └── db.js              # connexion à MongoDB Atlas
├── models/
│   └── Person.js           # schéma et modèle Person
├── controllers/
│   └── personController.js # logique métier (CRUD Mongoose)
├── routes/
│   └── personRoutes.js     # définition des routes Express
├── .env                     # variables d'environnement (non versionné)
├── .env.example             # modèle de configuration
├── .gitignore
├── package.json
└── server.js                # point d'entrée de l'application
```

## Prérequis

- Node.js ≥ 18
- Un cluster MongoDB Atlas actif
- Un utilisateur de base de données créé dans Atlas (Database Access)
- Ton IP whitelistée dans Atlas (Network Access)

## Installation

```bash
git clone <url-du-repo>
cd checkpoint-mongoose
npm install
```

## Configuration

Copie le fichier d'exemple et renseigne tes propres identifiants Atlas :

```bash
cp .env.example .env
```

```
MONGODB_URI='mongodb+srv://<user>:<password>@<cluster>.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0'
MONGODB_DB_NAME='mongoose-checkpoint'
NODE_ENV='development'
PORT=3000
```

> ⚠️ Si ton mot de passe contient des caractères spéciaux (`@`, `#`, `%`...), encode-les en URL (ex. `@` → `%40`), sinon l'URI ne sera pas correctement interprétée.

## Lancer le projet

```bash
npm run dev    # avec nodemon (rechargement automatique)
npm start      # sans nodemon
```

Le serveur démarre sur `http://localhost:3000`.

## Modèle Person

```js
{
  name: { type: String, required: true },
  age: Number,
  favoriteFoods: [String]
}
```

## Fonctionnalités implémentées

| #   | Fonctionnalité                             | Méthode Mongoose                  |
| --- | ------------------------------------------ | --------------------------------- |
| 1   | Créer et sauvegarder une personne          | `new Person()` + `.save()`        |
| 2   | Créer plusieurs personnes                  | `Model.create()`                  |
| 3   | Rechercher par nom                         | `Model.find()`                    |
| 4   | Rechercher une personne par aliment favori | `Model.findOne()`                 |
| 5   | Rechercher par `_id`                       | `Model.findById()`                |
| 6   | Mise à jour classique (find → edit → save) | `.findById()` + `.save()`         |
| 7   | Mise à jour directe                        | `Model.findOneAndUpdate()`        |
| 8   | Supprimer par `_id`                        | `Model.findByIdAndDelete()`       |
| 9   | Supprimer plusieurs documents              | `Model.deleteMany()`              |
| 10  | Chaînage de requêtes (sort, limit, select) | `.find().sort().limit().select()` |

## Routes API

Base URL : `/api/people`

| Méthode | Route                | Description                                                  |
| ------- | -------------------- | ------------------------------------------------------------ |
| POST    | `/`                  | Créer une personne                                           |
| POST    | `/bulk`              | Créer plusieurs personnes                                    |
| GET     | `/burritos`          | Personnes aimant les burritos (triées, limitées, sans l'âge) |
| GET     | `/search/:name`      | Rechercher par nom                                           |
| GET     | `/food/:food`        | Rechercher une personne par aliment favori                   |
| GET     | `/:id`               | Rechercher par `_id`                                         |
| PATCH   | `/add-hamburger/:id` | Ajouter "hamburger" aux aliments favoris                     |
| PATCH   | `/reset-age/:name`   | Fixer l'âge à 20                                             |
| DELETE  | `/mary`              | Supprimer toutes les personnes nommées "Mary"                |
| DELETE  | `/:id`               | Supprimer une personne par `_id`                             |

### Exemple de requête

```http
POST /api/people/
Content-Type: application/json

{
  "name": "Mehdi",
  "age": 25,
  "favoriteFoods": ["pizza", "couscous"]
}
```

**Réponse :**

```json
{
  "_id": "665f1b2e8f1b2c001c8e4a10",
  "name": "Mehdi",
  "age": 25,
  "favoriteFoods": ["pizza", "couscous"],
  "__v": 0
}
```

## Sécurité

- Identifiants MongoDB jamais commités (`.env` dans `.gitignore`)
- `mongoose.set('strictQuery', true)` — rejette les champs non définis dans le schéma
- `helmet()` — en-têtes HTTP sécurisés
- `express-rate-limit` — protection contre les abus (100 requêtes / 15 min par IP)
- Mode `debug` Mongoose désactivé automatiquement en production

## Dépannage

**`querySrv ECONNREFUSED` au démarrage**
Le DNS système ne résout pas correctement les enregistrements SRV utilisés par Atlas. Le projet force l'utilisation des DNS publics Google/Cloudflare dans `config/db.js` :

```js
dns.setServers(["8.8.8.8", "1.1.1.1"]);
```

**Le serveur répond `500` sur toutes les routes**
Vérifier la compatibilité des middlewares avec Express 5 (certains packages comme `express-mongo-sanitize` v2 ne sont pas encore compatibles).

## Auteur

Mehdi — WinchLabs
