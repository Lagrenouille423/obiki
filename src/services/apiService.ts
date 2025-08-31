const API_BASE_URL = 'http://localhost:3001/api';

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

class ApiService {
  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });

      const data = await response.json();

      if (!response.ok) {
        return { success: false, error: data.error || 'Une erreur est survenue' };
      }

      return { success: true, data };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Erreur de connexion' 
      };
    }
  }

  // Conversation endpoints
  async startConversation(characterId: string = 'char_001_lea') {
    return this.request('/conversation/start', {
      method: 'POST',
      body: JSON.stringify({ characterId }),
    });
  }

  async sendMessage(message: string, characterId: string, gameState: any, conversationHistory: any[]) {
    return this.request('/conversation/message', {
      method: 'POST',
      body: JSON.stringify({
        message,
        characterId,
        gameState,
        conversationHistory,
      }),
    });
  }

  async checkKeyPhrase(phrase: string, currentLevel: number) {
    return this.request('/conversation/check-key-phrase', {
      method: 'POST',
      body: JSON.stringify({ phrase, currentLevel }),
    });
  }

  // Memory endpoints
  async generateMemory(characterContext: string, memoryPrompt: string) {
    return this.request('/memory/generate', {
      method: 'POST',
      body: JSON.stringify({ characterContext, memoryPrompt }),
    });
  }

  async getExampleMemory() {
    return this.request('/memory/example');
  }

  async searchMemories(query: string, characterId: string, topK: number = 5) {
    return this.request('/memory/search', {
      method: 'POST',
      body: JSON.stringify({ query, characterId, topK }),
    });
  }

  async getLevelMemories(levelId: string) {
    return this.request(`/memory/level/${levelId}`);
  }

  // Character endpoints
  async generateCharacter(baseTraits: string[]) {
    return this.request('/character/generate', {
      method: 'POST',
      body: JSON.stringify({ baseTraits }),
    });
  }

  async getLeaCharacter() {
    return this.request('/character/lea');
  }

  async updateEmotionalState(characterId: string, mood?: string, openness?: number, trust?: number) {
    return this.request(`/character/${characterId}/emotional-state`, {
      method: 'PATCH',
      body: JSON.stringify({ mood, openness, trust }),
    });
  }

  // Game endpoints
  async getLevel(levelId: string) {
    return this.request(`/game/level/${levelId}`);
  }

  async getProgress(sessionId: string) {
    return this.request(`/game/progress/${sessionId}`);
  }

  async saveProgress(sessionId: string, gameState: any) {
    return this.request('/game/save', {
      method: 'POST',
      body: JSON.stringify({ sessionId, gameState }),
    });
  }

  async unlockLevel(currentLevel: number, keyPhrase: string, intimacyLevel: number) {
    return this.request('/game/unlock-level', {
      method: 'POST',
      body: JSON.stringify({ currentLevel, keyPhrase, intimacyLevel }),
    });
  }
}

export default new ApiService();
