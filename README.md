Optimisation de Prompt IA & Génération d’Images
📌 Présentation

Optimisation de Prompt IA & Génération d’Images est une application full-stack qui améliore les prompts fournis par l’utilisateur via une API IA avant de générer des images.
Le système est conçu pour améliorer automatiquement la qualité des prompts, garantissant des résultats de génération d’images plus précis et pertinents.

Ce projet illustre la structuration de la logique backend, l’intégration d’API et la conception d’un pipeline d’application.

🚀 Fonctionnalités

Optimisation des prompts via une API IA

Amélioration automatique des entrées utilisateur

Pipeline de génération d’images

Interface frontend pour l’interaction utilisateur

Serveur backend pour le traitement des requêtes

Communication API structurée

🏗️ Architecture

Le système suit une architecture simple client-serveur :

L’utilisateur soumet un prompt via l’interface frontend

Le backend reçoit le prompt

Le backend envoie le prompt à une API IA d’optimisation

Le prompt optimisé est renvoyé

La génération de l’image est déclenchée

L’image finale est renvoyée à l’utilisateur

🛠️ Technologies utilisées
Backend

Node.js

Express.js

Frontend

HTML

JavaScript

Intégration IA

API IA externe (optimisation de prompt & génération d’images)

⚙️ Installation
git clone https://github.com/seminvo04/ai-prompt-optimization.git
cd ai-prompt-optimization
npm install
node server.js 
