const express = require('express');
const ConversationService = require('../services/conversationService');
const { exampleMemory, leaPersonality, introductionDialogue } = require('../data/examples');

const router = express.Router();
const conversationService = new ConversationService();

// Démarrer une nouvelle conversation
router.post('/start', async (req, res) => {
  try {
    const { characterId = 'char_001_lea' } = req.body;
    
    // Pour la démo, on utilise le personnage Léa
    const character = leaPersonality;
    const gameState = {
      currentLevel: 1,
      intimacyLevel: 1,
      unlockedMemories: ['mem_001_childhood_garden'],
      discoveredKeyPhrases: [],
      conversationHistory: []
    };

    res.json({
      character,
      gameState,
      introductionDialogue,
      sessionId: `session_${Date.now()}`
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Envoyer un message dans la conversation
router.post('/message', async (req, res) => {
  try {
    const { message, characterId, gameState, conversationHistory } = req.body;
    
    if (!message || !characterId) {
      return res.status(400).json({ error: 'Message and characterId are required' });
    }

    const character = leaPersonality; // Pour la démo
    
    const response = await conversationService.generateResponse(
      message,
      character,
      gameState,
      conversationHistory || []
    );

    // Calcul de l'augmentation d'intimité
    const intimacyIncrease = conversationService.calculateIntimacyIncrease(
      message,
      response,
      gameState
    );

    const updatedGameState = {
      ...gameState,
      intimacyLevel: Math.min(gameState.intimacyLevel + intimacyIncrease, 10)
    };

    // Ajout du message à l'historique
    const newMessage = {
      id: `msg_${Date.now()}`,
      sender: 'character',
      content: response.content,
      timestamp: new Date(),
      emotionalTone: response.emotionalTone,
      triggeredMemory: response.triggeredMemory
    };

    res.json({
      message: newMessage,
      gameState: updatedGameState,
      intimacyIncrease,
      triggeredMemory: response.triggeredMemory
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Vérifier une phrase-clé pour débloquer le niveau suivant
router.post('/check-key-phrase', async (req, res) => {
  try {
    const { phrase, currentLevel } = req.body;
    
    const keyPhrases = {
      1: "Les souvenirs sont les seules choses qui nous appartiennent vraiment",
      2: "Parfois il faut accepter de se perdre pour se retrouver"
    };

    const expectedPhrase = keyPhrases[currentLevel];
    const similarity = calculateSimilarity(phrase.toLowerCase(), expectedPhrase.toLowerCase());
    
    const isCorrect = similarity > 0.8; // 80% de similarité requise
    
    res.json({
      isCorrect,
      similarity,
      expectedPhrase: isCorrect ? null : expectedPhrase,
      nextLevel: isCorrect ? currentLevel + 1 : currentLevel
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Fonction utilitaire pour calculer la similarité entre deux phrases
function calculateSimilarity(str1, str2) {
  const words1 = str1.split(' ');
  const words2 = str2.split(' ');
  
  let matches = 0;
  const maxLength = Math.max(words1.length, words2.length);
  
  words1.forEach(word => {
    if (words2.includes(word)) {
      matches++;
    }
  });
  
  return matches / maxLength;
}

module.exports = router;
