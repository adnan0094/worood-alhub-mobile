import { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, FlatList, Dimensions } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ScreenContainer } from '@/components/screen-container';
import { IMAGES } from '@/lib/images-data';
import * as Haptics from 'expo-haptics';

const { width } = Dimensions.get('window');
const ITEM_SIZE = (width - 32) / 2;

export default function FavoritesScreen() {
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    try {
      const saved = await AsyncStorage.getItem('favorites');
      if (saved) {
        setFavorites(JSON.parse(saved));
      }
    } catch (error) {
      console.error('Error loading favorites:', error);
    }
  };

  const favoriteImages = IMAGES.filter((img) => favorites.includes(img.id));

  const handleRemoveFavorite = (imageId: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    const updated = favorites.filter((id) => id !== imageId);
    setFavorites(updated);
    AsyncStorage.setItem('favorites', JSON.stringify(updated));
  };

  return (
    <ScreenContainer className="bg-slate-900">
      <View className="flex-1">
        {/* Header */}
        <View className="items-center gap-2 mb-4 px-4">
          <Text className="text-3xl font-bold text-pink-400">❤️ المفضلة</Text>
          <Text className="text-sm text-gray-400">
            {favoriteImages.length} صورة محفوظة
          </Text>
        </View>

        {/* Empty State */}
        {favoriteImages.length === 0 ? (
          <View className="flex-1 justify-center items-center gap-4">
            <Text className="text-4xl">💔</Text>
            <Text className="text-white text-lg font-semibold">لا توجد صور مفضلة</Text>
            <Text className="text-gray-400 text-center px-4">
              أضف صورك المفضلة من الشاشة الرئيسية بالضغط على قلب الحب
            </Text>
          </View>
        ) : (
          /* Favorites Grid */
          <FlatList
            data={favoriteImages}
            keyExtractor={(item) => item.id}
            numColumns={2}
            columnWrapperStyle={{ gap: 8, paddingHorizontal: 16 }}
            contentContainerStyle={{ gap: 8, paddingBottom: 16 }}
            renderItem={({ item }) => (
              <View className="rounded-2xl overflow-hidden border-2 border-pink-400 relative">
                <Image
                  source={item.path}
                  style={{ width: ITEM_SIZE, height: ITEM_SIZE }}
                  resizeMode="cover"
                />
                <TouchableOpacity
                  onPress={() => handleRemoveFavorite(item.id)}
                  className="absolute top-2 right-2 bg-red-500 rounded-full w-8 h-8 items-center justify-center"
                >
                  <Text className="text-white text-lg">✕</Text>
                </TouchableOpacity>
                <View className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-70 p-2">
                  <Text className="text-white text-xs font-semibold text-center">
                    {item.arabicName}
                  </Text>
                </View>
              </View>
            )}
          />
        )}
      </View>
    </ScreenContainer>
  );
}
