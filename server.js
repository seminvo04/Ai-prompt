const express = require('express');
const cors = require('cors');
require('dotenv').config();
// fetch est natif dans Node.js 18+

const app = express();
const PORT = 3000;

function cleanPrompt(str) {
  return str
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/\s*'\s*/g, "'")          // espaces autour des apostrophes droites
    .replace(/['‘’‛‵]/g, "'")         // apostrophes typographiques → '
    .replace(/["“”‟]/g, '"')          // guillemets typographiques → "
    .replace(/[–—]/g, '-')             // tirets longs → -
    .replace(/\n/g, ' ')               // sauts de ligne
    .replace(/[^\w\s.,!?'":()\-]/g, '') // caractères non supportés
    .trim();
}

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Route pour améliorer le prompt avec Gemini
app.post('/api/improve-prompt', async (req, res) => {
    try {
        const { description } = req.body;
        
        if (!description) {
            return res.status(400).json({ error: 'Description requise' });
        }

        const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
        
        if (!GEMINI_API_KEY) {
            console.error('❌ Clé API Gemini manquante dans le fichier .env');
            return res.status(500).json({ error: 'Clé API Gemini manquante. Vérifiez votre fichier .env' });
        }

        console.log('📝 Amélioration du prompt avec Gemini...');
        console.log('   Description originale:', description);

        // Appel à l'API Gemini
        const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;
        
        const response = await fetch(geminiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: `Tu es un expert en création de prompts pour la génération d'images par IA. 
L'utilisateur veut créer une image avec cette description : "${description}"

Améliore ce prompt pour qu'il soit détaillé, précis et efficace pour une IA de génération d'images.

Ajoute des détails sur :
- Le sujet principal avec des caractéristiques précises
- Le style artistique (réaliste, cartoon, peinture, photographie, etc.)
- L'éclairage (lumière naturelle, dorée, dramatique, etc.)
- L'atmosphère (joyeuse, mystérieuse, paisible, etc.)
- La composition (gros plan, plan large, etc.)
- Les couleurs dominantes
- L'arrière-plan
- Les détails et textures
- La qualité (haute résolution, ultra détaillé)

Crée un prompt riche et descriptif.

Le prompt doit rester en français.
Réponds UNIQUEMENT avec le prompt amélioré en français, sans explications supplémentaires, sans guillemets, sans préambule.`
                    }]
                }],
                generationConfig: {
                    temperature: 0.9,
                    maxOutputTokens: 2000,
                }
            })
        });

        const data = await response.json();
        
        if (!response.ok) {
            console.error('❌ Erreur Gemini:', JSON.stringify(data, null, 2));
            return res.status(response.status).json({ 
                error: 'Erreur lors de l\'appel à Gemini API',
                details: data.error?.message || 'Erreur inconnue'
            });
        }

        // Vérifier que la réponse contient bien le prompt amélioré
        if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
            console.error('❌ Réponse Gemini invalide:', JSON.stringify(data, null, 2));
            return res.status(500).json({ 
                error: 'Réponse invalide de Gemini API',
                details: data 
            });
        }

        let improvedPrompt = data.candidates[0].content.parts[0].text.trim();
        
        console.log('✅ Prompt amélioré (brut):', improvedPrompt);
        console.log('   Longueur:', improvedPrompt.length, 'caractères');
        
        
        
        res.json({ improvedPrompt });

    } catch (error) {
        console.error('❌ Erreur serveur:', error.message);
        console.error('   Stack:', error.stack);
        res.status(500).json({ 
            error: 'Erreur serveur lors de l\'amélioration du prompt',
            message: error.message 
        });
    }
});

// Route pour générer l'image avec Pollinations.ai
app.post('/api/generate-image', async (req, res) => {
  try {
    let { prompt } = req.body;
    if (!prompt) return res.status(400).json({ error: 'Prompt requis' });

    prompt = cleanPrompt(prompt);        // ← nettoyage
    const encodedPrompt = encodeURIComponent(prompt);
    const width = 1024, height = 768;
    const seed = Math.floor(Math.random() * 1_000_000);
    const imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=${width}&height=${height}&seed=${seed}&nologo=true&enhance=true`;

    console.log('✅ URL générée :', imageUrl);
    res.json({ imageUrl, prompt, seed });
  } catch (err) {
    console.error('❌ Erreur /api/generate-image :', err);
    res.status(500).json({ error: 'Erreur serveur', message: err.message });
  }
});

// Route optionnelle pour régénérer avec un seed différent
app.post('/api/regenerate-image', async (req, res) => {
    try {
        const { prompt } = req.body;
        
        if (!prompt) {
            return res.status(400).json({ error: 'Prompt requis' });
        }

        console.log('🔄 Régénération de l\'image...');

        const encodedPrompt = encodeURIComponent(prompt);
        const width = 1024;
        const height = 768;
        const seed = Math.floor(Math.random() * 1000000);
        
        const imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=${width}&height=${height}&seed=${seed}&nologo=true&enhance=true`;
        
        console.log('✅ Nouvelle image générée');
        
        res.json({ 
            imageUrl,
            prompt,
            seed 
        });

    } catch (error) {
        console.error('❌ Erreur serveur:', error.message);
        res.status(500).json({ 
            error: 'Erreur serveur lors de la régénération de l\'image',
            message: error.message 
        });
    }
});

// Route de test pour vérifier que le serveur fonctionne
app.get('/api/test', (req, res) => {
    res.json({ 
        status: 'ok', 
        message: 'Le serveur fonctionne correctement',
        geminiConfigured: !!process.env.GEMINI_API_KEY
    });
});

// Route proxy pour servir les images (éviter les problèmes CORS)
app.get('/api/image-proxy', async (req, res) => {
    try {
        const { url } = req.query;
        
        if (!url) {
            return res.status(400).json({ error: 'URL manquante' });
        }

        console.log('🔄 Proxy image:', url);

        const response = await fetch(url);
        
        if (!response.ok) {
            console.error('❌ Erreur proxy:', response.status);
            return res.status(response.status).json({ error: 'Impossible de récupérer l\'image' });
        }

        // Avec fetch natif de Node.js 18+
        const buffer = Buffer.from(await response.arrayBuffer());
        const contentType = response.headers.get('content-type') || 'image/png';
        
        console.log('✅ Image récupérée, taille:', buffer.length, 'bytes');
        
        res.set('Content-Type', contentType);
        res.set('Cache-Control', 'public, max-age=31536000');
        res.send(buffer);

    } catch (error) {
        console.error('❌ Erreur proxy:', error.message);
        console.error('   Stack:', error.stack);
        res.status(500).json({ error: 'Erreur lors de la récupération de l\'image' });
    }
});

app.listen(PORT, () => {
    console.log(`\n🚀 Serveur démarré sur http://localhost:${PORT}`);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('📝 Configuration:');
    
    if (process.env.GEMINI_API_KEY) {
        console.log('   ✅ Gemini API configurée');
    } else {
        console.log('   ❌ Gemini API NON configurée - Vérifiez votre fichier .env');
    }
    
    console.log('   ✅ Pollinations.ai pour la génération d\'images (gratuit)');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('💡 Ouvrez http://localhost:3000 dans votre navigateur');
    console.log('🧪 Test: http://localhost:3000/api/test\n');
});