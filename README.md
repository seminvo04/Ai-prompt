# AI Prompt Optimization & Image Generation

AI Prompt Optimization & Image Generation est une application full-stack permettant d’améliorer automatiquement un prompt utilisateur via une API d’intelligence artificielle avant de générer une image.

Le système optimise la qualité du prompt afin d’obtenir des résultats plus précis et cohérents lors de la génération d’images.

Ce projet met en avant la conception d’architecture backend, l’orchestration d’API et la mise en place d’un pipeline structuré de traitement des requêtes — dans une logique d’ingénierie logicielle.

---

## 🚀 Fonctionnalités

- Optimisation automatique des prompts via une API IA
- Pipeline structuré de traitement des requêtes
- Génération d’images basée sur IA
- Interface frontend simple et fonctionnelle
- Backend Express pour la gestion des requêtes
- Communication asynchrone avec API externe
- Séparation claire frontend / backend

---

## 🏗️ Architecture du système

L’application repose sur une architecture client-serveur :

1. L’utilisateur saisit un prompt via l’interface web.
2. Le backend reçoit et valide la requête.
3. Le prompt est envoyé à une API d’optimisation.
4. Le prompt optimisé est récupéré.
5. Une seconde requête déclenche la génération d’image.
6. L’image générée est renvoyée et affichée à l’utilisateur.

Cette approche permet un prétraitement intelligent des entrées afin d’améliorer la qualité du résultat final.

---

## 🛠️ Stack technique

### Backend
- Node.js
- Express.js

### Frontend
- HTML
- JavaScript (Vanilla)

### Intégration IA
- API externe pour optimisation de prompt
- API externe pour génération d’image

---

## 📦 Structure du projet
``` Ai prompt/
├── public/
│ ├── index.html
│ ├── image-viewer.html
│
├── server.js
├── package.json
├── package-lock.json
└── .gitignore
```

---

## ⚙️ Installation

Cloner le projet :

```bash
git clone https://github.com/seminvo04/Ai-prompt.git
cd ai-prompt-optimization
```
Installer les dépendances :
```
npm install
```
Démarrer le serveur :
```
node server.js
```
Ouvrir ensuite dans le navigateur :

http://localhost:3000

👨‍💻 Auteur

Réalisé par Eunock CHEDEME. N'hésitez pas à poser vos questions, signaler un bug ou proposer des idées.

Vos suggestions sont les bienvenues 🙂
