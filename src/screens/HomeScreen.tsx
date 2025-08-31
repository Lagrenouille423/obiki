import React from 'react';
import { View, Text, TouchableOpacity, ImageBackground, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

export default function HomeScreen() {
  const navigation = useNavigation();

  return (
    <ImageBackground 
      source={{ uri: 'https://images.unsplash.com/photo-1519681393784-d120c3b0aed6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80' }}
      className="flex-1"
      resizeMode="cover"
    >
      <LinearGradient
        colors={['rgba(26, 26, 46, 0.8)', 'rgba(15, 52, 96, 0.9)']}
        className="flex-1 justify-center items-center px-8"
      >
        <View className="items-center mb-16">
          <Text className="text-6xl font-game text-white mb-4 tracking-wider">
            OBIKI
          </Text>
          <Text className="text-lg font-story text-gray-200 text-center leading-6">
            Plongez dans les souvenirs d'âmes perdues
          </Text>
        </View>

        <View className="w-full space-y-4">
          <TouchableOpacity
            onPress={() => navigation.navigate('Game')}
            className="bg-accent-pink rounded-2xl py-4 px-8 shadow-lg"
          >
            <Text className="text-white text-xl font-game text-center tracking-wide">
              COMMENCER L'AVENTURE
            </Text>
          </TouchableOpacity>

          <TouchableOpacity className="border-2 border-white/30 rounded-2xl py-4 px-8">
            <Text className="text-white text-lg font-game text-center tracking-wide">
              CONTINUER
            </Text>
          </TouchableOpacity>

          <TouchableOpacity className="border-2 border-white/20 rounded-2xl py-3 px-8">
            <Text className="text-gray-300 text-base font-game text-center tracking-wide">
              PARAMÈTRES
            </Text>
          </TouchableOpacity>
        </View>

        <View className="absolute bottom-8 items-center">
          <Text className="text-gray-400 text-sm font-story">
            Un voyage émotionnel interactif
          </Text>
        </View>
      </LinearGradient>
    </ImageBackground>
  );
}
