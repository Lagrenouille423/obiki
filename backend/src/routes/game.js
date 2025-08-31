const express = require('express');
const { level1Environment, keyPhrases } = require('../data/examples');

const router = express.Router();

// Récupérer les informations d'un niveau
router.get('/level/:levelId', (req, res) => {
  const { levelId } = req.params;
  
  if (levelId === '1') {
    res.json({
      level: level1Environment,
      description: "Premier niveau dans l'appartement parisien de Léa"
    });
  } else {
    res.status(404).json({ error: 'Level not found' });
  }
});

// Vérifier la progression du joueur
router.get('/progress/:sessionId', (req, res) => {
  const { sessionId } = req.params;
  
  // Simulation des données de progression
  res.json({
    sessionId,
    currentLevel: 1,
    intimacyLevel: 3.5,
    unlockedMemories: ['mem_001_childhood_garden', 'mem_003_art_school_discovery'],
    discoveredKeyPhrases: [],
    totalPlayTime: '00:15:32',
    achievements: [
      { id: 'first_conversation', name: 'Première rencontre', unlocked: true },
      { id: 'memory_unlock', name: 'Gardien de souvenirs', unlocked: true }
    ]
  });
});

// Sauvegarder la progression
router.post('/save', (req, res) => {
  const { sessionId, gameState } = req.body;
  
  if (!sessionId || !gameState) {
    return res.status(400).json({ error: 'sessionId and gameState are required' });
  }
  
  // Simulation de la sauvegarde
  res.json({
    success: true,
    sessionId,
    savedAt: new Date(),
    message: 'Progression sauvegardée avec succès'
  });
});

// Débloquer un nouveau niveau
router.post('/unlock-level', (req, res) => {
  const { currentLevel, keyPhrase, intimacyLevel } = req.body;
  
  const expectedPhrase = keyPhrases[`level${currentLevel}`];
  const similarity = calculatePhraseSimilarity(keyPhrase, expectedPhrase);
  
  const canUnlock = similarity > 0.75 && intimacyLevel >= (currentLevel * 2);
  
  res.json({
    canUnlock,
    similarity,
    requiredIntimacy: currentLevel * 2,
    currentIntimacy: intimacyLevel,
    nextLevel: canUnlock ? currentLevel + 1 : currentLevel,
    hint: canUnlock ? null : "Explorez davantage les souvenirs de Léa..."
  });
});

function calculatePhraseSimilarity(input, expected) {
  const words1 = input.toLowerCase().split(' ');
  const words2 = expected.toLowerCase().split(' ');
  
  let matches = 0;
  words1.forEach(word => {
    if (words2.includes(word)) matches++;
  });
  
  return matches / Math.max(words1.length, words2.length);
}

module.exports = router;
