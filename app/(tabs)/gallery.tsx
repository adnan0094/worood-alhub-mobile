import { useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, Dimensions, FlatList } from 'react-native';
import { ScreenContainer } from '@/components/screen-container';
import { IMAGES, CATEGORIES } from '@/lib/images-data';
import * as Haptics from 'expo-haptics';

const { width } = Dimensions.get('window');
const ITEM_SIZE = (width - 32) / 2;

export default function GalleryScreen() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredImages = selectedCategory
    ? IMAGES.filter((img) => img.category === selectedCategory)
    : IMAGES;

  const categories = Object.entries(CATEGORIES).map(([key, value]) => ({
    id: key,
    ...value,
  }));

  const handleSelectCategory = (categoryId: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedCategory(selectedCategory === categoryId ? null : categoryId);
  };

  return (
    <ScreenContainer className="bg-slate-900">
      <View className="flex-1">
        {/* Header */}
        <View className="items-center gap-2 mb-4 px-4">
          <Text className="text-3xl font-bold text-pink-400">🖼️ المعرض</Text>
          <Text className="text-sm text-gray-400">
            {filteredImages.length} صورة
          </Text>
        </View>

        {/* Category Filter */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="mb-4 px-4"
          contentContainerStyle={{ gap: 8 }}
        >
          {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              onPress={() => handleSelectCategory(category.id)}
              className={`px-4 py-2 rounded-full flex-row items-center gap-2 ${
                selectedCategory === category.id
                  ? 'bg-pink-500'
                  : 'bg-slate-700'
              }`}
            >
              <Text className="text-lg">{category.icon}</Text>
              <Text className={`font-semibold text-sm ${
                selectedCategory === category.id
                  ? 'text-white'
                  : 'text-gray-300'
              }`}>
                {category.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Images Grid */}
        <FlatList
          data={filteredImages}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={{ gap: 8, paddingHorizontal: 16 }}
          contentContainerStyle={{ gap: 8, paddingBottom: 16 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
              activeOpacity={0.8}
              className="rounded-2xl overflow-hidden border-2 border-pink-400"
            >
              <Image
                source={item.path}
                style={{ width: ITEM_SIZE, height: ITEM_SIZE }}
                resizeMode="cover"
              />
              <View className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-30 justify-end p-2">
                <Text className="text-white text-xs font-semibold text-center">
                  {item.arabicName}
                </Text>
              </View>
            </TouchableOpacity>
          )}
        />
      </View>
    </ScreenContainer>
  );
}
