const { OpenAI } = require('openai');
const { v4: uuidv4 } = require('uuid');

// Pinecone import with error handling
let Pinecone;
try {
  Pinecone = require('@pinecone-database/pinecone').Pinecone;
} catch (error) {
  console.warn('Pinecone not available, using mock storage');
}

class RAGService {
  constructor() {
    this.openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
    
    // Initialize Pinecone if available
    if (Pinecone) {
      try {
        this.pinecone = new Pinecone({
          apiKey: process.env.PINECONE_API_KEY,
        });
        this.index = this.pinecone.index(process.env.PINECONE_INDEX_NAME);
      } catch (error) {
        console.warn('Failed to initialize Pinecone:', error.message);
        this.pinecone = null;
        this.index = null;
      }
    } else {
      this.pinecone = null;
      this.index = null;
    }
    
    // Mock storage for development
    this.mockMemories = new Map();
  }

  async generateMemory(characterContext, memoryPrompt) {
    const prompt = `
Tu es un générateur de souvenirs pour un personnage de jeu narratif. 
Contexte du personnage: ${characterContext}
Thème du souvenir: ${memoryPrompt}

Génère un souvenir structuré en 3 actes avec les métadonnées suivantes:

STRUCTURE REQUISE:
{
  "title": "Titre évocateur du souvenir",
  "content": {
    "introduction": "Mise en place du contexte et de l'ambiance (2-3 phrases)",
    "intrigue": "Développement de l'événement principal avec tension émotionnelle (4-5 phrases)",
    "denouement": "Résolution et impact émotionnel sur le personnage (2-3 phrases)"
  },
  "metadata": {
    "lifePeriod": "childhood|adolescence|young_adult|adult",
    "dominantEmotions": ["émotion1", "émotion2"],
    "context": "Contexte social/familial de l'événement",
    "location": "Lieu précis du souvenir",
    "relationships": ["personne1", "personne2"],
    "themes": ["thème1", "thème2"],
    "emotionalIntensity": 1-10,
    "accessibilityLevel": 1-5
  }
}

Le souvenir doit être:
- Émotionnellement riche et nuancé
- Cohérent avec la personnalité du personnage
- Suffisamment détaillé pour créer de l'empathie
- Authentique et crédible
`;

    try {
      const response = await this.openai.chat.completions.create({
        model: "gpt-4",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.8,
        max_tokens: 1000,
      });

      const memoryData = JSON.parse(response.choices[0].message.content);
      memoryData.id = uuidv4();
      memoryData.createdAt = new Date();

      return memoryData;
    } catch (error) {
      console.error('Error generating memory:', error);
      throw new Error('Failed to generate memory');
    }
  }

  async embedMemory(memory) {
    const textToEmbed = `${memory.title} ${memory.content.introduction} ${memory.content.intrigue} ${memory.content.denouement}`;
    
    try {
      const response = await this.openai.embeddings.create({
        model: "text-embedding-3-large",
        input: textToEmbed,
      });

      return response.data[0].embedding;
    } catch (error) {
      console.error('Error creating embedding:', error);
      throw new Error('Failed to create embedding');
    }
  }

  async storeMemory(memory, embedding) {
    try {
      if (this.index) {
        await this.index.upsert([{
          id: memory.id,
          values: embedding,
          metadata: {
            title: memory.title,
            lifePeriod: memory.metadata.lifePeriod,
            dominantEmotions: memory.metadata.dominantEmotions.join(','),
            context: memory.metadata.context,
            location: memory.metadata.location,
            themes: memory.metadata.themes.join(','),
            emotionalIntensity: memory.metadata.emotionalIntensity,
            accessibilityLevel: memory.metadata.accessibilityLevel,
          }
        }]);
      } else {
        // Store in mock storage
        this.mockMemories.set(memory.id, { memory, embedding });
      }

      return memory.id;
    } catch (error) {
      console.error('Error storing memory:', error);
      // Fallback to mock storage
      this.mockMemories.set(memory.id, { memory, embedding });
      return memory.id;
    }
  }

  async searchRelevantMemories(query, characterId, topK = 5) {
    try {
      if (this.index) {
        const queryEmbedding = await this.openai.embeddings.create({
          model: "text-embedding-3-large",
          input: query,
        });

        const searchResponse = await this.index.query({
          vector: queryEmbedding.data[0].embedding,
          topK,
          includeMetadata: true,
          filter: {
            characterId: { $eq: characterId }
          }
        });

        return searchResponse.matches;
      } else {
        // Mock search in local storage
        const memories = Array.from(this.mockMemories.values());
        return memories.slice(0, topK).map(item => ({
          id: item.memory.id,
          score: 0.8,
          metadata: {
            title: item.memory.title,
            emotionalIntensity: item.memory.metadata.emotionalIntensity
          }
        }));
      }
    } catch (error) {
      console.error('Error searching memories:', error);
      // Return mock data as fallback
      return [{
        id: 'mem_001_childhood_garden',
        score: 0.9,
        metadata: {
          title: 'Le jardin secret de grand-mère',
          emotionalIntensity: 8
        }
      }];
    }
  }

  async generateCharacterPersonality(baseTraits) {
    const prompt = `
Génère une personnalité complète pour un personnage féminin de jeu narratif basée sur ces traits: ${baseTraits.join(', ')}

STRUCTURE REQUISE:
{
  "name": "Prénom du personnage",
  "personality": {
    "traits": ["trait1", "trait2", "trait3", "trait4", "trait5"],
    "speechStyle": "formal|casual|poetic|direct",
    "emotionalVulnerabilities": ["vulnérabilité1", "vulnérabilité2"],
    "coreBeliefs": ["croyance1", "croyance2", "croyance3"],
    "defenseMechanisms": ["mécanisme1", "mécanisme2"]
  },
  "currentEmotionalState": {
    "mood": "État d'esprit actuel",
    "openness": 1-10,
    "trust": 1-10
  }
}

Le personnage doit être:
- Complexe et nuancé psychologiquement
- Cohérent dans ses réactions
- Capable d'évolution émotionnelle
- Authentique et attachant
`;

    try {
      const response = await this.openai.chat.completions.create({
        model: "gpt-4",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7,
        max_tokens: 800,
      });

      const personality = JSON.parse(response.choices[0].message.content);
      personality.id = uuidv4();

      return personality;
    } catch (error) {
      console.error('Error generating personality:', error);
      throw new Error('Failed to generate personality');
    }
  }
}

module.exports = RAGService;
