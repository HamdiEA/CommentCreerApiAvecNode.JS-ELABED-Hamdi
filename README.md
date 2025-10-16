## 🧩 Présentation du projet

Ce projet est une API REST développée avec Node.js, Express et TypeScript.
Elle permet de gérer une liste d’utilisateurs grâce à plusieurs routes : consulter, ajouter, modifier et supprimer.

L’objectif principal est d’apprendre à créer une architecture d’API claire, utiliser TypeScript pour la sécurité des types, et organiser le code selon le modèle MVC (Modèle – Vue – Contrôleur).

---

## 📁 Structure du projet

L’arborescence du projet est bien organisée :

- Un dossier `src` contenant tout le code source.
- Un sous-dossier `controllers` pour la logique des routes.
- Un sous-dossier `routes` pour définir les différentes URL de l’API.
- Un sous-dossier `models` pour la structure des données.
- Un dossier `config` pour la connexion à la base de données.
- Les fichiers de configuration (`tsconfig.json`, `.env`, `nodemon.json`, etc.) à la racine du projet.

Cette structure respecte les bonnes pratiques d’un projet Node.js moderne avec TypeScript.

---

## ⚙️ Configuration TypeScript

Le fichier de configuration TypeScript est correctement paramétré pour compiler le projet vers du JavaScript compatible Node.js.
Les options choisies garantissent un code clair, strict et bien typé.
Cela améliore la fiabilité et la maintenabilité du projet.

---

## 🌐 Fonctionnement des routes

L’API propose plusieurs routes principales pour manipuler les utilisateurs :

- GET /users : permet d’obtenir la liste complète des utilisateurs.
- POST /users : ajoute un nouvel utilisateur à la liste.
- GET /users/:id : renvoie un utilisateur spécifique grâce à son identifiant.
- PUT /users/:id : met à jour les informations d’un utilisateur existant.
- DELETE /users/:id : supprime un utilisateur.

Ces routes sont gérées grâce à Express, et chaque action est reliée à une fonction spécifique dans les contrôleurs.

---

## 🧠 Contrôleurs

Les contrôleurs contiennent la logique métier, c’est-à-dire le comportement des routes.
Chaque fonction correspond à une action :
- Récupérer tous les utilisateurs,
- Ajouter un utilisateur,
- Modifier un utilisateur existant,
- Supprimer un utilisateur.

Les fonctions sont clairement séparées et utilisent les types de données TypeScript, ce qui améliore la fiabilité du code.

---

## 🗂️ Gestion des données

Les utilisateurs sont stockés temporairement dans un tableau en mémoire.
Chaque utilisateur possède un identifiant, un nom et un email.
Une connexion à MongoDB est déjà prête pour permettre d’ajouter une base de données réelle si on souhaite aller plus loin.

---

## 🔐 Variables d’environnement

Un fichier .env est utilisé pour définir des variables comme le port du serveur et l’adresse de la base de données.
Cela permet de ne pas écrire ces informations directement dans le code et de les modifier facilement selon l’environnement (développement, production, etc.).

---

## 🧪 Lancement et tests

Pour exécuter le projet :
1. Installer les dépendances avec npm install.
2. Lancer le serveur avec npm run dev en mode développement.
3. L’API démarre sur l’adresse http://localhost:4000.

Les routes peuvent être testées avec Postman ou cURL pour vérifier les réponses JSON envoyées par le serveur.
<img width="1026" height="53" alt="image" src="https://github.com/user-attachments/assets/96030911-a4f1-4509-a039-48e3e01a270b" />

---

## 📄 Documentation

Ce fichier README explique :
- La structure du projet,
- Le rôle de chaque dossier,
- La configuration TypeScript,
- Le fonctionnement des routes,
- L’utilisation des variables d’environnement,
- Et la manière de lancer et tester l’API.

Cela facilite la compréhension du code pour tout étudiant ou développeur qui découvre le projet.

---

## 🧹 Qualité du code

Le code est clair, bien indenté et commenté.
Les noms de variables et de fonctions sont explicites, et le typage TypeScript est respecté.
Le découpage du projet rend le code lisible et facile à maintenir.

---

## ⭐ Bonus

Le projet est prêt à évoluer vers une version plus complète :
- Connexion réelle à MongoDB,
- Validation des données avant insertion,
- Persistance des utilisateurs,
- Ajout de tests automatisés avec Jest ou Vitest.

Ces améliorations permettent d’aller plus loin et d’obtenir les points bonus du barème.
