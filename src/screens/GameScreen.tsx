import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { Message, GameState, Character } from '../types';

export default function GameScreen() {
  const navigation = useNavigation();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [gameState, setGameState] = useState<GameState>({
    currentLevel: 1,
    intimacyLevel: 1,
    unlockedMemories: ['mem_001_childhood_garden'],
    discoveredKeyPhrases: [],
    conversationHistory: []
  });
  const [character, setCharacter] = useState<Character | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    initializeGame();
  }, []);

  const initializeGame = async () => {
    // Simulation de l'initialisation avec les données d'exemple
    const introMessages: Message[] = [
      {
        id: "intro_001",
        sender: "character",
        content: "Bonjour... Je ne m'attendais pas à avoir de la visite aujourd'hui. *regarde par la fenêtre* Paris est si beau quand il pleut, vous ne trouvez pas ?",
        timestamp: new Date(),
        emotionalTone: "curiosité mêlée de mélancolie"
      },
      {
        id: "intro_002",
        sender: "character",
        content: "Je m'appelle Léa. *sourit timidement* J'étais en train de regarder ces vieilles photos... Elles me rappellent tellement de choses.",
        timestamp: new Date(),
        emotionalTone: "introspection nostalgique"
      }
    ];
    
    setMessages(introMessages);
  };

  const sendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: `msg_${Date.now()}`,
      sender: 'player',
      content: inputText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    // Simulation de réponse de l'IA
    setTimeout(() => {
      const aiResponse: Message = {
        id: `msg_${Date.now() + 1}`,
        sender: 'character',
        content: generateSimulatedResponse(inputText),
        timestamp: new Date(),
        emotionalTone: 'thoughtful'
      };
      
      setMessages(prev => [...prev, aiResponse]);
      setIsLoading(false);
    }, 2000);
  };

  const generateSimulatedResponse = (userInput: string): string => {
    const responses = [
      "C'est intéressant que vous disiez ça... *regarde ses mains* Cela me rappelle quelque chose.",
      "Vous savez, peu de gens me posent ce genre de questions. *sourit doucement* Ça me touche.",
      "Il y a longtemps que personne ne m'avait écoutée ainsi... *pause* Merci.",
      "Vos mots résonnent en moi. Ils me rappellent un souvenir particulier..."
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  };

  return (
    <LinearGradient
      colors={['#1a1a2e', '#16213e']}
      className="flex-1"
    >
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        {/* Header */}
        <View className="pt-12 pb-4 px-6 border-b border-white/10">
          <View className="flex-row justify-between items-center">
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Text className="text-white text-lg">←</Text>
            </TouchableOpacity>
            <View className="items-center">
              <Text className="text-white font-game text-lg">Léa</Text>
              <Text className="text-gray-400 text-sm">Niveau {gameState.currentLevel}</Text>
            </View>
            <TouchableOpacity onPress={() => navigation.navigate('Memory')}>
              <Text className="text-accent-gold text-lg">📖</Text>
            </TouchableOpacity>
          </View>
          
          {/* Intimacy Bar */}
          <View className="mt-4">
            <Text className="text-gray-300 text-xs mb-2">Intimité: {gameState.intimacyLevel}/10</Text>
            <View className="bg-gray-700 h-2 rounded-full">
              <View 
                className="bg-accent-pink h-2 rounded-full"
                style={{ width: `${(gameState.intimacyLevel / 10) * 100}%` }}
              />
            </View>
          </View>
        </View>

        {/* Messages */}
        <ScrollView className="flex-1 px-4 py-4">
          {messages.map((message) => (
            <View
              key={message.id}
              className={`mb-4 ${message.sender === 'player' ? 'items-end' : 'items-start'}`}
            >
              <View
                className={`max-w-[80%] p-4 rounded-2xl ${
                  message.sender === 'player'
                    ? 'bg-accent-pink'
                    : 'bg-white/10 border border-white/20'
                }`}
              >
                <Text
                  className={`${
                    message.sender === 'player' ? 'text-white' : 'text-gray-100'
                  } font-story leading-5`}
                >
                  {message.content}
                </Text>
                {message.emotionalTone && (
                  <Text className="text-xs text-gray-400 mt-2 italic">
                    {message.emotionalTone}
                  </Text>
                )}
              </View>
            </View>
          ))}
          
          {isLoading && (
            <View className="items-start mb-4">
              <View className="bg-white/10 border border-white/20 p-4 rounded-2xl">
                <Text className="text-gray-300 font-story">Léa réfléchit...</Text>
              </View>
            </View>
          )}
        </ScrollView>

        {/* Input */}
        <View className="p-4 border-t border-white/10">
          <View className="flex-row items-center bg-white/10 rounded-2xl px-4 py-2">
            <TextInput
              value={inputText}
              onChangeText={setInputText}
              placeholder="Écrivez votre message..."
              placeholderTextColor="#9CA3AF"
              className="flex-1 text-white font-story text-base py-2"
              multiline
              maxLength={500}
            />
            <TouchableOpacity
              onPress={sendMessage}
              disabled={!inputText.trim() || isLoading}
              className={`ml-2 p-2 rounded-full ${
                inputText.trim() && !isLoading ? 'bg-accent-pink' : 'bg-gray-600'
              }`}
            >
              <Text className="text-white text-lg">→</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}
