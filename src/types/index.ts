export interface Memory {
  id: string;
  title: string;
  content: {
    introduction: string;
    intrigue: string;
    denouement: string;
  };
  metadata: {
    lifePeriod: 'childhood' | 'adolescence' | 'young_adult' | 'adult';
    dominantEmotions: string[];
    context: string;
    location: string;
    relationships: string[];
    themes: string[];
    emotionalIntensity: number; // 1-10
    accessibilityLevel: number; // 1-5 (how deep/intimate)
  };
  createdAt: Date;
}

export interface Character {
  id: string;
  name: string;
  personality: {
    traits: string[];
    speechStyle: 'formal' | 'casual' | 'poetic' | 'direct';
    emotionalVulnerabilities: string[];
    coreBeliefs: string[];
    defenseMechanisms: string[];
  };
  currentEmotionalState: {
    mood: string;
    openness: number; // 1-10
    trust: number; // 1-10
  };
  memories: Memory[];
}

export interface GameState {
  currentLevel: number;
  intimacyLevel: number;
  unlockedMemories: string[];
  discoveredKeyPhrases: string[];
  conversationHistory: Message[];
}

export interface Message {
  id: string;
  sender: 'player' | 'character';
  content: string;
  timestamp: Date;
  emotionalTone?: string;
  triggeredMemory?: string;
}

export interface Level {
  id: number;
  environment: {
    name: string;
    description: string;
    atmosphere: string;
    availableMemories: string[];
  };
  keyPhrase: string;
  unlockConditions: {
    requiredIntimacy: number;
    requiredMemories: string[];
  };
}
