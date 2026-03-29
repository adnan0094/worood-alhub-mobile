/**
 * بيانات الصور المدمجة في تطبيق ورود الحب
 * تحتوي على معلومات كل صورة: الاسم، الفئة، المسار، والوصف
 */

import type { ImageSourcePropType } from 'react-native';

export interface ImageData {
  id: string;
  name: string;
  category: 'red' | 'pink' | 'white' | 'yellow' | 'love' | 'nature';
  path: ImageSourcePropType;
  description: string;
  arabicName: string;
}

export const IMAGES: ImageData[] = [
  // ورود حمراء
  {
    id: 'rose_red_01',
    name: 'Red Rose 1',
    arabicName: 'وردة حمراء 1',
    category: 'red',
    path: require('@/assets/images/rose_red_01.jpg'),
    description: 'وردة حمراء جميلة رمز الحب والعاطفة',
  },
  {
    id: 'rose_red_02',
    name: 'Red Rose 2',
    arabicName: 'وردة حمراء 2',
    category: 'red',
    path: require('@/assets/images/rose_red_02.jpg'),
    description: 'وردة حمراء ناعمة مع قطرات الندى',
  },
  {
    id: 'rose_mixed_01',
    name: 'Mixed Red Roses',
    arabicName: 'ورود حمراء مختلطة',
    category: 'red',
    path: require('@/assets/images/rose_mixed_01.jpg'),
    description: 'باقة ورود حمراء جميلة',
  },

  // ورود وردية
  {
    id: 'rose_pink_01',
    name: 'Pink Rose 1',
    arabicName: 'وردة وردية 1',
    category: 'pink',
    path: require('@/assets/images/rose_pink_01.jpg'),
    description: 'وردة وردية فاتحة وناعمة',
  },
  {
    id: 'rose_pink_02',
    name: 'Pink Rose 2',
    arabicName: 'وردة وردية 2',
    category: 'pink',
    path: require('@/assets/images/rose_pink_02.jpg'),
    description: 'وردة وردية مع أوراق خضراء',
  },
  {
    id: 'rose_pink_03',
    name: 'Pink Rose 3',
    arabicName: 'وردة وردية 3',
    category: 'pink',
    path: require('@/assets/images/rose_pink_03.jpg'),
    description: 'وردة وردية متفتحة بجمال طبيعي',
  },
  {
    id: 'rose_pink_tunnel',
    name: 'Pink Rose Tunnel',
    arabicName: 'نفق الورود الوردية',
    category: 'pink',
    path: require('@/assets/images/rose_pink_tunnel.jpg'),
    description: 'نفق جميل من الورود الوردية',
  },
  {
    id: 'rose_pink_garden',
    name: 'Pink Rose Garden',
    arabicName: 'حديقة الورود الوردية',
    category: 'pink',
    path: require('@/assets/images/rose_pink_garden.jpg'),
    description: 'حديقة رائعة مليئة بالورود الوردية',
  },

  // ورود بيضاء
  {
    id: 'rose_white_01',
    name: 'White Rose 1',
    arabicName: 'وردة بيضاء 1',
    category: 'white',
    path: require('@/assets/images/rose_white_01.jpg'),
    description: 'وردة بيضاء نقية رمز البراءة',
  },
  {
    id: 'rose_white_02',
    name: 'White Rose 2',
    arabicName: 'وردة بيضاء 2',
    category: 'white',
    path: require('@/assets/images/rose_white_02.jpg'),
    description: 'وردة بيضاء ناعمة مع ملمس ناعم',
  },
  {
    id: 'rose_white_dew',
    name: 'White Rose with Dew',
    arabicName: 'وردة بيضاء مع الندى',
    category: 'white',
    path: require('@/assets/images/rose_white_dew.jpg'),
    description: 'وردة بيضاء مع قطرات ندى براقة',
  },

  // ورود صفراء
  {
    id: 'rose_yellow_01',
    name: 'Yellow Rose 1',
    arabicName: 'وردة صفراء 1',
    category: 'yellow',
    path: require('@/assets/images/rose_yellow_01.jpg'),
    description: 'وردة صفراء مشرقة رمز الفرح والسعادة',
  },
  {
    id: 'rose_yellow_02',
    name: 'Yellow Rose 2',
    arabicName: 'وردة صفراء 2',
    category: 'yellow',
    path: require('@/assets/images/rose_yellow_02.jpg'),
    description: 'وردة صفراء متفتحة بجمال طبيعي',
  },
  {
    id: 'rose_yellow_03',
    name: 'Yellow Rose 3',
    arabicName: 'وردة صفراء 3',
    category: 'yellow',
    path: require('@/assets/images/rose_yellow_03.jpg'),
    description: 'وردة صفراء ذهبية براقة',
  },

  // ورود الحب
  {
    id: 'rose_love_heart',
    name: 'Love Heart Rose',
    arabicName: 'قلب من الورود',
    category: 'love',
    path: require('@/assets/images/rose_love_heart.jpg'),
    description: 'قلب جميل مصنوع من الورود الحمراء',
  },
  {
    id: 'rose_love_petals',
    name: 'Love Petals',
    arabicName: 'بتلات الحب',
    category: 'love',
    path: require('@/assets/images/rose_love_petals.jpg'),
    description: 'بتلات ورود متناثرة بشكل رومانسي',
  },

  // طبيعة وزهور
  {
    id: 'nature_flowers_01',
    name: 'Nature Flowers 1',
    arabicName: 'زهور الطبيعة 1',
    category: 'nature',
    path: require('@/assets/images/nature_flowers_01.jpg'),
    description: 'زهور برية جميلة في الطبيعة',
  },
  {
    id: 'nature_flowers_02',
    name: 'Nature Flowers 2',
    arabicName: 'زهور الطبيعة 2',
    category: 'nature',
    path: require('@/assets/images/nature_flowers_02.jpg'),
    description: 'حقل مليء بالزهور الملونة',
  },
  {
    id: 'nature_flowers_03',
    name: 'Nature Flowers 3',
    arabicName: 'زهور الطبيعة 3',
    category: 'nature',
    path: require('@/assets/images/nature_flowers_03.jpg'),
    description: 'زهور برية في ضوء الشمس الذهبي',
  },
  {
    id: 'nature_flowers_04',
    name: 'Nature Flowers 4',
    arabicName: 'زهور الطبيعة 4',
    category: 'nature',
    path: require('@/assets/images/nature_flowers_04.jpg'),
    description: 'حديقة طبيعية مع زهور متنوعة',
  },
  {
    id: 'nature_flowers_05',
    name: 'Nature Flowers 5',
    arabicName: 'زهور الطبيعة 5',
    category: 'nature',
    path: require('@/assets/images/nature_flowers_05.jpg'),
    description: 'زهور بنفسجية في الحقول',
  },
  {
    id: 'nature_flowers_06',
    name: 'Nature Flowers 6',
    arabicName: 'زهور الطبيعة 6',
    category: 'nature',
    path: require('@/assets/images/nature_flowers_06.jpg'),
    description: 'زهور بيضاء صغيرة جميلة',
  },
  {
    id: 'nature_flowers_07',
    name: 'Nature Flowers 7',
    arabicName: 'زهور الطبيعة 7',
    category: 'nature',
    path: require('@/assets/images/nature_flowers_07.jpg'),
    description: 'زهور برتقالية في الطبيعة',
  },
  {
    id: 'nature_yellow_flowers',
    name: 'Nature Yellow Flowers',
    arabicName: 'زهور صفراء طبيعية',
    category: 'nature',
    path: require('@/assets/images/nature_yellow_flowers.jpg'),
    description: 'حقل من الزهور الصفراء الجميلة',
  },
];

// تصنيفات الصور
export const CATEGORIES = {
  red: { name: 'ورود حمراء', icon: '🔴', color: '#e8547a' },
  pink: { name: 'ورود وردية', icon: '💗', color: '#ff85a1' },
  white: { name: 'ورود بيضاء', icon: '⚪', color: '#ffffff' },
  yellow: { name: 'ورود صفراء', icon: '🟡', color: '#ffd700' },
  love: { name: 'ورود الحب', icon: '❤️', color: '#ff0000' },
  nature: { name: 'طبيعة وزهور', icon: '🌿', color: '#4caf50' },
} as const;

// اقتباسات رومانسية
export const QUOTES = [
  'الحب هو أجمل شعور في العالم 🌹',
  'الورود تتحدث لغة الحب والرومانسية 💕',
  'في كل وردة، هناك قصة حب جميلة 💐',
  'الحب مثل الوردة، ناعم وجميل وعطر 🌺',
  'الورود الحمراء رمز الحب الخالد ❤️',
  'الجمال الحقيقي يكمن في بساطة الطبيعة 🌸',
  'الحب ينمو مثل الورود في حديقة القلب 🌷',
  'كل وردة تحمل معها رسالة حب 💌',
  'الطبيعة تعلمنا أن الحب أجمل من كل شيء 🌼',
  'في عطر الورود، نجد عطر الحب الأبدي 🌹',
];

/**
 * الحصول على الصور حسب الفئة
 */
export function getImagesByCategory(category: string): ImageData[] {
  return IMAGES.filter((img) => img.category === category);
}

/**
 * الحصول على صورة عشوائية
 */
export function getRandomImage(): ImageData {
  return IMAGES[Math.floor(Math.random() * IMAGES.length)];
}

/**
 * الحصول على الصورة التالية
 */
export function getNextImage(currentId: string): ImageData {
  const currentIndex = IMAGES.findIndex((img) => img.id === currentId);
  const nextIndex = (currentIndex + 1) % IMAGES.length;
  return IMAGES[nextIndex];
}

/**
 * الحصول على الصورة السابقة
 */
export function getPreviousImage(currentId: string): ImageData {
  const currentIndex = IMAGES.findIndex((img) => img.id === currentId);
  const prevIndex = (currentIndex - 1 + IMAGES.length) % IMAGES.length;
  return IMAGES[prevIndex];
}

/**
 * الحصول على اقتباس عشوائي
 */
export function getRandomQuote(): string {
  return QUOTES[Math.floor(Math.random() * QUOTES.length)];
}
