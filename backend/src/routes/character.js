const express = require('express');
const RAGService = require('../services/ragService');
const { leaPersonality } = require('../data/examples');

const router = express.Router();
const ragService = new RAGService();

// Générer une nouvelle personnalité de personnage
router.post('/generate', async (req, res) => {
  try {
    const { baseTraits } = req.body;
    
    if (!baseTraits || !Array.isArray(baseTraits)) {
      return res.status(400).json({ 
        error: 'baseTraits array is required' 
      });
    }

    const personality = await ragService.generateCharacterPersonality(baseTraits);
    
    res.json({
      success: true,
      personality
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Récupérer la personnalité de Léa (exemple)
router.get('/lea', (req, res) => {
  res.json({
    character: leaPersonality,
    description: "Personnage principal féminin du niveau 1"
  });
});

// Mettre à jour l'état émotionnel d'un personnage
router.patch('/:characterId/emotional-state', (req, res) => {
  try {
    const { characterId } = req.params;
    const { mood, openness, trust } = req.body;
    
    // Pour la démo, on simule la mise à jour
    const updatedState = {
      mood: mood || leaPersonality.currentEmotionalState.mood,
      openness: openness || leaPersonality.currentEmotionalState.openness,
      trust: trust || leaPersonality.currentEmotionalState.trust
    };
    
    res.json({
      characterId,
      previousState: leaPersonality.currentEmotionalState,
      newState: updatedState,
      timestamp: new Date()
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
