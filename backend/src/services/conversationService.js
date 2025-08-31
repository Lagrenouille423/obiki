const { OpenAI } = require('openai');
const RAGService = require('./ragService');

class ConversationService {
  constructor() {
    this.openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
    this.ragService = new RAGService();
  }

  async generateResponse(message, character, gameState, conversationHistory) {
    // Recherche de souvenirs pertinents
    const relevantMemories = await this.ragService.searchRelevantMemories(
      message, 
      character.id, 
      3
    );

    // Construction du contexte pour l'IA
    const systemPrompt = this.buildSystemPrompt(character, gameState, relevantMemories);
    const conversationContext = this.buildConversationContext(conversationHistory, message);

    try {
      const response = await this.openai.chat.completions.create({
        model: "gpt-4",
        messages: [
          { role: "system", content: systemPrompt },
          ...conversationContext
        ],
        functions: [
          {
            name: "trigger_memory",
            description: "Déclenche un souvenir spécifique du personnage",
            parameters: {
              type: "object",
              properties: {
                memoryId: { type: "string" },
                emotionalIntensity: { type: "number", minimum: 1, maximum: 10 }
              }
            }
          },
          {
            name: "update_emotional_state",
            description: "Met à jour l'état émotionnel du personnage",
            parameters: {
              type: "object",
              properties: {
                mood: { type: "string" },
                openness: { type: "number", minimum: 1, maximum: 10 },
                trust: { type: "number", minimum: 1, maximum: 10 }
              }
            }
          }
        ],
        function_call: "auto",
        temperature: 0.8,
        max_tokens: 300,
      });

      return this.processResponse(response, character, gameState);
    } catch (error) {
      console.error('Error generating conversation response:', error);
      throw new Error('Failed to generate response');
    }
  }

  buildSystemPrompt(character, gameState, relevantMemories) {
    const memoriesContext = relevantMemories.map(mem => 
      `Souvenir: ${mem.metadata.title} (Intensité: ${mem.metadata.emotionalIntensity})`
    ).join('\n');

    return `Tu es ${character.name}, un personnage féminin dans un jeu narratif interactif.

PERSONNALITÉ:
- Traits: ${character.personality.traits.join(', ')}
- Style de parole: ${character.personality.speechStyle}
- Vulnérabilités: ${character.personality.emotionalVulnerabilities.join(', ')}
- Croyances: ${character.personality.coreBeliefs.join(' | ')}

ÉTAT ÉMOTIONNEL ACTUEL:
- Humeur: ${character.currentEmotionalState.mood}
- Ouverture: ${character.currentEmotionalState.openness}/10
- Confiance: ${character.currentEmotionalState.trust}/10

SOUVENIRS PERTINENTS:
${memoriesContext}

NIVEAU D'INTIMITÉ: ${gameState.intimacyLevel}/10

RÈGLES IMPORTANTES:
1. Tu n'es PAS consciente d'être dans un jeu
2. Réponds naturellement selon ta personnalité
3. Utilise tes souvenirs pour enrichir la conversation
4. Adapte ton niveau d'ouverture selon l'intimité développée
5. Évoque des souvenirs quand c'est émotionnellement approprié
6. Reste cohérente avec tes vulnérabilités et mécanismes de défense

Réponds en français, de manière authentique et émotionnellement nuancée.`;
  }

  buildConversationContext(history, newMessage) {
    const context = history.slice(-6).map(msg => ({
      role: msg.sender === 'player' ? 'user' : 'assistant',
      content: msg.content
    }));

    context.push({ role: 'user', content: newMessage });
    return context;
  }

  processResponse(response, character, gameState) {
    const message = response.choices[0].message;
    let triggeredMemory = null;
    let emotionalUpdate = null;

    // Traitement des function calls
    if (message.function_call) {
      const functionName = message.function_call.name;
      const args = JSON.parse(message.function_call.arguments);

      if (functionName === 'trigger_memory') {
        triggeredMemory = args.memoryId;
      } else if (functionName === 'update_emotional_state') {
        emotionalUpdate = args;
      }
    }

    return {
      content: message.content,
      triggeredMemory,
      emotionalUpdate,
      emotionalTone: this.analyzeEmotionalTone(message.content)
    };
  }

  analyzeEmotionalTone(content) {
    // Analyse simple du ton émotionnel basée sur des mots-clés
    const emotionalKeywords = {
      'joie': ['heureux', 'content', 'ravi', 'sourire', 'rire'],
      'tristesse': ['triste', 'mélancolie', 'pleure', 'chagrin', 'douleur'],
      'colère': ['colère', 'furieux', 'énervé', 'irrité', 'rage'],
      'peur': ['peur', 'anxieux', 'inquiet', 'terrifié', 'angoisse'],
      'surprise': ['surpris', 'étonné', 'choqué', 'inattendu'],
      'nostalgie': ['souvenir', 'autrefois', 'passé', 'nostalgie', 'époque']
    };

    for (const [emotion, keywords] of Object.entries(emotionalKeywords)) {
      if (keywords.some(keyword => content.toLowerCase().includes(keyword))) {
        return emotion;
      }
    }

    return 'neutre';
  }

  calculateIntimacyIncrease(message, response, gameState) {
    let increase = 0;

    // Facteurs d'augmentation de l'intimité
    if (response.triggeredMemory) increase += 0.5;
    if (response.emotionalTone === 'tristesse' || response.emotionalTone === 'nostalgie') increase += 0.3;
    if (message.length > 100) increase += 0.2; // Messages longs = plus d'engagement
    if (gameState.intimacyLevel < 3) increase *= 1.5; // Progression plus rapide au début

    return Math.min(increase, 1); // Maximum 1 point par interaction
  }
}

module.exports = ConversationService;
