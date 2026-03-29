import { View, Text, TouchableOpacity, ScrollView, Linking } from 'react-native';
import { ScreenContainer } from '@/components/screen-container';
import * as Haptics from 'expo-haptics';

export default function SettingsScreen() {
  const handleOpenLink = (url: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    Linking.openURL(url);
  };

  return (
    <ScreenContainer className="bg-slate-900">
      <ScrollView className="flex-1 px-4">
        {/* Header */}
        <View className="items-center gap-2 mb-6 mt-4">
          <Text className="text-3xl font-bold text-pink-400">⚙️ الإعدادات</Text>
        </View>

        {/* About App */}
        <View className="bg-slate-800 rounded-2xl p-4 mb-4 border border-pink-300">
          <Text className="text-lg font-bold text-pink-300 mb-3">ℹ️ عن التطبيق</Text>
          <View className="gap-2">
            <View className="flex-row justify-between">
              <Text className="text-gray-400">اسم التطبيق:</Text>
              <Text className="text-white font-semibold">ورود الحب</Text>
            </View>
            <View className="flex-row justify-between">
              <Text className="text-gray-400">الإصدار:</Text>
              <Text className="text-white font-semibold">1.0.0</Text>
            </View>
            <View className="flex-row justify-between">
              <Text className="text-gray-400">المطور:</Text>
              <Text className="text-white font-semibold">Adnan</Text>
            </View>
          </View>
        </View>

        {/* App Features */}
        <View className="bg-slate-800 rounded-2xl p-4 mb-4 border border-pink-300">
          <Text className="text-lg font-bold text-pink-300 mb-3">✨ مميزات التطبيق</Text>
          <View className="gap-2">
            <Text className="text-gray-300">🖼️ معرض صور متكامل مع 24 صورة</Text>
            <Text className="text-gray-300">📷 التقاط صور من الكاميرا</Text>
            <Text className="text-gray-300">📤 إرسال الصور إلى تليجرام</Text>
            <Text className="text-gray-300">❤️ حفظ الصور المفضلة</Text>
            <Text className="text-gray-300">🎨 واجهة جميلة وسهلة الاستخدام</Text>
          </View>
        </View>

        {/* Contact & Links */}
        <View className="bg-slate-800 rounded-2xl p-4 mb-4 border border-pink-300">
          <Text className="text-lg font-bold text-pink-300 mb-3">🔗 روابط مهمة</Text>
          <TouchableOpacity
            onPress={() => handleOpenLink('https://github.com/adnan0094/worood-alhub')}
            className="bg-slate-700 rounded-xl p-3 mb-2 flex-row items-center justify-between"
          >
            <Text className="text-white font-semibold">GitHub</Text>
            <Text className="text-pink-400">→</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => handleOpenLink('https://t.me/adnan0094')}
            className="bg-slate-700 rounded-xl p-3 flex-row items-center justify-between"
          >
            <Text className="text-white font-semibold">تليجرام</Text>
            <Text className="text-pink-400">→</Text>
          </TouchableOpacity>
        </View>

        {/* Privacy & Terms */}
        <View className="bg-slate-800 rounded-2xl p-4 mb-6 border border-pink-300">
          <Text className="text-lg font-bold text-pink-300 mb-3">📋 معلومات مهمة</Text>
          <Text className="text-gray-300 text-sm leading-relaxed mb-3">
            هذا التطبيق مصمم لعرض صور الورود والطبيعة بشكل جميل وسهل الاستخدام. يمكنك حفظ صورك المفضلة والتقاط صور جديدة من الكاميرا وإرسالها إلى بوت تليجرام.
          </Text>
          <Text className="text-gray-400 text-xs">
            جميع الصور مستخدمة لأغراض تعليمية وترفيهية فقط.
          </Text>
        </View>

        {/* Footer */}
        <View className="items-center mb-8">
          <Text className="text-gray-500 text-sm">🌹 ورود الحب © 2024</Text>
          <Text className="text-gray-600 text-xs mt-2">Made with ❤️ by Adnan</Text>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
