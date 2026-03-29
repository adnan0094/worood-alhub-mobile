import { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { ScreenContainer } from '@/components/screen-container';
import { IMAGES, getNextImage, getPreviousImage, getRandomImage, getRandomQuote, CATEGORIES } from '@/lib/images-data';
import * as Haptics from 'expo-haptics';

const { width, height } = Dimensions.get('window');

export default function HomeScreen() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [isAutoPlay, setIsAutoPlay] = useState(false);
  const [quote, setQuote] = useState('');

  useEffect(() => {
    setQuote(getRandomQuote());
  }, []);

  const currentImage = IMAGES[currentImageIndex];
  const isFavorite = favorites.includes(currentImage.id);
  const categoryInfo = CATEGORIES[currentImage.category];

  const handleNextImage = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setCurrentImageIndex((prev) => (prev + 1) % IMAGES.length);
  };

  const handlePreviousImage = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setCurrentImageIndex((prev) => (prev - 1 + IMAGES.length) % IMAGES.length);
  };

  const handleToggleFavorite = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    if (isFavorite) {
      setFavorites(favorites.filter((id) => id !== currentImage.id));
    } else {
      setFavorites([...favorites, currentImage.id]);
    }
  };

  const handleRandomImage = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const randomIndex = Math.floor(Math.random() * IMAGES.length);
    setCurrentImageIndex(randomIndex);
  };

  return (
    <ScreenContainer className="bg-gradient-to-b from-slate-900 to-slate-950">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="flex-1">
        <View className="flex-1 justify-between py-4 px-4">
          {/* Header */}
          <View className="items-center gap-2 mb-4">
            <Text className="text-4xl font-bold text-pink-400">🌹 ورود الحب</Text>
            <Text className="text-sm text-pink-300 italic text-center">{quote}</Text>
          </View>

          {/* Main Image */}
          <View className="flex-1 justify-center items-center mb-4">
            <View className="rounded-3xl overflow-hidden shadow-2xl border-4 border-pink-400">
              <Image
                source={currentImage.path}
                style={{ width: width - 40, height: height * 0.45 }}
                resizeMode="cover"
              />
            </View>
          </View>

          {/* Image Info */}
          <View className="bg-slate-800 rounded-2xl p-4 mb-4 border border-pink-300">
            <Text className="text-xl font-bold text-pink-300 mb-1">{currentImage.arabicName}</Text>
            <Text className="text-sm text-gray-300 mb-2">{currentImage.description}</Text>
            <View className="flex-row justify-between items-center">
              <View className="flex-row items-center gap-2">
                <Text className="text-lg">{categoryInfo.icon}</Text>
                <Text className="text-sm text-gray-400">{categoryInfo.name}</Text>
              </View>
              <Text className="text-xs text-gray-500">
                {currentImageIndex + 1} / {IMAGES.length}
              </Text>
            </View>
          </View>

          {/* Controls */}
          <View className="gap-3">
            {/* Navigation Buttons */}
            <View className="flex-row justify-between items-center gap-2">
              <TouchableOpacity
                onPress={handlePreviousImage}
                className="flex-1 bg-pink-500 rounded-xl py-3 items-center active:opacity-80"
              >
                <Text className="text-white font-bold text-lg">← السابقة</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleRandomImage}
                className="flex-1 bg-yellow-500 rounded-xl py-3 items-center active:opacity-80"
              >
                <Text className="text-white font-bold text-lg">🎲 عشوائية</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleNextImage}
                className="flex-1 bg-pink-500 rounded-xl py-3 items-center active:opacity-80"
              >
                <Text className="text-white font-bold text-lg">التالية →</Text>
              </TouchableOpacity>
            </View>

            {/* Action Buttons */}
            <View className="flex-row justify-between items-center gap-2">
              <TouchableOpacity
                onPress={handleToggleFavorite}
                className={`flex-1 rounded-xl py-3 items-center active:opacity-80 ${
                  isFavorite ? 'bg-red-500' : 'bg-gray-600'
                }`}
              >
                <Text className="text-white font-bold text-lg">{isFavorite ? '❤️ مفضلة' : '🤍 إضافة'}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
