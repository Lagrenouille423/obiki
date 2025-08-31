import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Modal } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { Memory } from '../types';

export default function MemoryScreen() {
  const navigation = useNavigation();
  const [memories, setMemories] = useState<Memory[]>([]);
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    loadMemories();
  }, []);

  const loadMemories = () => {
    // Simulation des souvenirs disponibles
    const exampleMemories: Memory[] = [
      {
        id: "mem_001_childhood_garden",
        title: "Le jardin secret de grand-mère",
        content: {
          introduction: "J'avais sept ans quand grand-mère m'a montré son jardin caché derrière la vieille remise. Les roses trémières se dressaient comme des géants colorés, et l'odeur de la lavande flottait dans l'air chaud de juillet.",
          intrigue: "Ce jour-là, elle m'a confié son secret : chaque fleur plantée représentait un souvenir précieux de grand-père, disparu l'année précédente. Ses mains tremblaient en caressant les pétales d'une pivoine rouge. 'Celle-ci, c'est notre premier baiser,' murmura-t-elle, les larmes aux yeux.",
          denouement: "Ce serment d'enfant est devenu le fondement de ma relation aux souvenirs. Aujourd'hui encore, je ne peux voir une pivoine sans sentir cette responsabilité sacrée de préserver ce qui compte vraiment."
        },
        metadata: {
          lifePeriod: "childhood",
          dominantEmotions: ["nostalgie", "responsabilité", "amour familial"],
          context: "Moment d'intimité intergénérationnelle",
          location: "Jardin secret chez grand-mère",
          relationships: ["grand-mère", "grand-père"],
          themes: ["transmission", "deuil", "nature"],
          emotionalIntensity: 8,
          accessibilityLevel: 3
        },
        createdAt: new Date()
      },
      {
        id: "mem_003_art_school_discovery",
        title: "La révélation artistique",
        content: {
          introduction: "Dix-huit ans, première année aux Beaux-Arts. Je me sentais perdue parmi tous ces étudiants qui semblaient déjà savoir qui ils étaient.",
          intrigue: "Puis il y a eu ce cours de peinture où le professeur nous a demandé de peindre notre plus grande peur. Mes mains ont tremblé, le pinceau a glissé, et soudain... quelque chose de magique s'est produit. Les couleurs se sont mélangées d'elles-mêmes, créant quelque chose que je n'avais jamais imaginé.",
          denouement: "Ce jour-là, j'ai compris que l'art n'était pas une technique à maîtriser, mais une vérité à révéler. Ma voie était tracée."
        },
        metadata: {
          lifePeriod: "young_adult",
          dominantEmotions: ["révélation", "confiance", "passion"],
          context: "Découverte de sa vocation artistique",
          location: "École des Beaux-Arts, Paris",
          relationships: ["professeur d'art", "étudiants"],
          themes: ["art", "identité", "vocation"],
          emotionalIntensity: 9,
          accessibilityLevel: 2
        },
        createdAt: new Date()
      }
    ];
    
    setMemories(exampleMemories);
  };

  const openMemory = (memory: Memory) => {
    setSelectedMemory(memory);
    setModalVisible(true);
  };

  const getEmotionColor = (emotions: string[]) => {
    const colorMap: { [key: string]: string } = {
      'nostalgie': 'bg-purple-500',
      'responsabilité': 'bg-blue-500',
      'révélation': 'bg-yellow-500',
      'confiance': 'bg-green-500',
      'passion': 'bg-red-500',
      'amour familial': 'bg-pink-500'
    };
    
    return colorMap[emotions[0]] || 'bg-gray-500';
  };

  return (
    <LinearGradient
      colors={['#1a1a2e', '#16213e']}
      className="flex-1"
    >
      {/* Header */}
      <View className="pt-12 pb-6 px-6 border-b border-white/10">
        <View className="flex-row justify-between items-center">
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text className="text-white text-lg">←</Text>
          </TouchableOpacity>
          <Text className="text-white font-game text-xl">Souvenirs</Text>
          <View className="w-6" />
        </View>
        <Text className="text-gray-400 text-sm mt-2 text-center">
          Explorez les fragments de mémoire de Léa
        </Text>
      </View>

      {/* Memories List */}
      <ScrollView className="flex-1 px-4 py-6">
        {memories.map((memory) => (
          <TouchableOpacity
            key={memory.id}
            onPress={() => openMemory(memory)}
            className="mb-4 bg-white/5 border border-white/10 rounded-2xl p-4"
          >
            <View className="flex-row justify-between items-start mb-3">
              <Text className="text-white font-story text-lg flex-1 mr-2">
                {memory.title}
              </Text>
              <View className="flex-row">
                {Array.from({ length: memory.metadata.accessibilityLevel }, (_, i) => (
                  <Text key={i} className="text-accent-gold text-xs">🔒</Text>
                ))}
              </View>
            </View>
            
            <Text className="text-gray-300 font-story text-sm mb-3 leading-5">
              {memory.content.introduction.substring(0, 100)}...
            </Text>
            
            <View className="flex-row justify-between items-center">
              <View className="flex-row space-x-2">
                {memory.metadata.dominantEmotions.slice(0, 2).map((emotion, index) => (
                  <View
                    key={index}
                    className={`px-2 py-1 rounded-full ${getEmotionColor(memory.metadata.dominantEmotions)}`}
                  >
                    <Text className="text-white text-xs font-game">
                      {emotion}
                    </Text>
                  </View>
                ))}
              </View>
              
              <View className="flex-row items-center">
                <Text className="text-gray-400 text-xs mr-2">
                  {memory.metadata.lifePeriod}
                </Text>
                <View className="flex-row">
                  {Array.from({ length: memory.metadata.emotionalIntensity }, (_, i) => (
                    <Text key={i} className="text-accent-pink text-xs">♥</Text>
                  )).slice(0, 5)}
                </View>
              </View>
            </View>
          </TouchableOpacity>
        ))}
        
        {/* Locked Memory Placeholder */}
        <View className="mb-4 bg-gray-800/30 border border-gray-600/50 rounded-2xl p-4">
          <View className="flex-row justify-between items-center mb-3">
            <Text className="text-gray-500 font-story text-lg">??? Souvenir verrouillé</Text>
            <Text className="text-gray-600 text-2xl">🔒</Text>
          </View>
          <Text className="text-gray-500 font-story text-sm">
            Développez votre intimité avec Léa pour débloquer ce souvenir...
          </Text>
        </View>
      </ScrollView>

      {/* Memory Detail Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View className="flex-1 bg-black/80 justify-center items-center p-4">
          <View className="bg-dark-200 rounded-3xl p-6 w-full max-h-[80%]">
            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-white font-game text-xl flex-1">
                {selectedMemory?.title}
              </Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Text className="text-gray-400 text-2xl">×</Text>
              </TouchableOpacity>
            </View>
            
            {selectedMemory && (
              <ScrollView className="max-h-96">
                <View className="mb-4">
                  <Text className="text-accent-gold font-game text-sm mb-2">INTRODUCTION</Text>
                  <Text className="text-gray-200 font-story leading-6 mb-4">
                    {selectedMemory.content.introduction}
                  </Text>
                </View>
                
                <View className="mb-4">
                  <Text className="text-accent-gold font-game text-sm mb-2">INTRIGUE</Text>
                  <Text className="text-gray-200 font-story leading-6 mb-4">
                    {selectedMemory.content.intrigue}
                  </Text>
                </View>
                
                <View className="mb-4">
                  <Text className="text-accent-gold font-game text-sm mb-2">DÉNOUEMENT</Text>
                  <Text className="text-gray-200 font-story leading-6 mb-4">
                    {selectedMemory.content.denouement}
                  </Text>
                </View>
                
                <View className="border-t border-white/20 pt-4">
                  <Text className="text-gray-400 text-xs mb-2">
                    Lieu: {selectedMemory.metadata.location}
                  </Text>
                  <Text className="text-gray-400 text-xs">
                    Intensité émotionnelle: {selectedMemory.metadata.emotionalIntensity}/10
                  </Text>
                </View>
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>
    </LinearGradient>
  );
}
