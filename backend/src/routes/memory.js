const express = require('express');
const RAGService = require('../services/ragService');
const { exampleMemory } = require('../data/examples');

const router = express.Router();
const ragService = new RAGService();

// Générer un nouveau souvenir
router.post('/generate', async (req, res) => {
  try {
    const { characterContext, memoryPrompt } = req.body;
    
    if (!characterContext || !memoryPrompt) {
      return res.status(400).json({ 
        error: 'characterContext and memoryPrompt are required' 
      });
    }

    const memory = await ragService.generateMemory(characterContext, memoryPrompt);
    const embedding = await ragService.embedMemory(memory);
    const memoryId = await ragService.storeMemory(memory, embedding);

    res.json({
      success: true,
      memory,
      memoryId
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Récupérer un souvenir exemple
router.get('/example', (req, res) => {
  res.json({
    memory: exampleMemory,
    description: "Exemple de document RAG structuré pour le système Obiki"
  });
});

// Rechercher des souvenirs pertinents
router.post('/search', async (req, res) => {
  try {
    const { query, characterId, topK = 5 } = req.body;
    
    if (!query || !characterId) {
      return res.status(400).json({ 
        error: 'query and characterId are required' 
      });
    }

    const memories = await ragService.searchRelevantMemories(query, characterId, topK);
    
    res.json({
      memories,
      query,
      resultCount: memories.length
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Récupérer les souvenirs disponibles pour un niveau
router.get('/level/:levelId', (req, res) => {
  const { levelId } = req.params;
  
  // Pour la démo, retourner les souvenirs du niveau 1
  if (levelId === '1') {
    res.json({
      level: 1,
      availableMemories: [
        {
          id: "mem_001_childhood_garden",
          title: "Le jardin secret de grand-mère",
          preview: "J'avais sept ans quand grand-mère m'a montré son jardin caché...",
          accessibilityLevel: 3,
          isUnlocked: true
        },
        {
          id: "mem_002_first_heartbreak",
          title: "Premier chagrin d'amour",
          preview: "Seize ans, et le monde qui s'effondrait...",
          accessibilityLevel: 4,
          isUnlocked: false
        },
        {
          id: "mem_003_art_school_discovery",
          title: "La révélation artistique",
          preview: "Ce jour où j'ai compris que l'art était ma voie...",
          accessibilityLevel: 2,
          isUnlocked: true
        }
      ]
    });
  } else {
    res.status(404).json({ error: 'Level not found' });
  }
});

module.exports = router;
