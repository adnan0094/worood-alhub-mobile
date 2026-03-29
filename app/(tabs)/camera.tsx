import { useState, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { ScreenContainer } from '@/components/screen-container';
import { sendPhotoWithMessage } from '@/lib/telegram-service';
import * as Haptics from 'expo-haptics';

export default function CameraScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [isTakingPhoto, setIsTakingPhoto] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const cameraRef = useRef<CameraView>(null);

  useEffect(() => {
    if (!permission?.granted) {
      requestPermission();
    }
  }, [permission, requestPermission]);

  const handleTakePhoto = async () => {
    if (!cameraRef.current) return;

    try {
      setIsTakingPhoto(true);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.8,
        base64: false,
      });

      if (photo) {
        await handleSendPhoto(photo.uri);
      }
    } catch (error) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Alert.alert('خطأ', 'فشل التقاط الصورة');
    } finally {
      setIsTakingPhoto(false);
    }
  };

  const handleSendPhoto = async (photoUri: string) => {
    try {
      setIsSending(true);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

      const message = `صورة جديدة من الكاميرا - ${new Date().toLocaleString('ar-EG')}`;
      const result = await sendPhotoWithMessage(photoUri, message);

      if (result.success) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        Alert.alert('نجح', result.message || 'تم إرسال الصورة بنجاح');
      } else {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        Alert.alert('خطأ', result.error || 'فشل إرسال الصورة');
      }
    } catch (error) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Alert.alert('خطأ', 'حدث خطأ أثناء إرسال الصورة');
    } finally {
      setIsSending(false);
    }
  };

  if (!permission) {
    return (
      <ScreenContainer className="bg-slate-900 justify-center items-center">
        <Text className="text-white text-center">جاري تحميل الكاميرا...</Text>
      </ScreenContainer>
    );
  }

  if (!permission.granted) {
    return (
      <ScreenContainer className="bg-slate-900 justify-center items-center gap-4">
        <Text className="text-white text-center text-lg font-bold mb-4">
          نحتاج إلى إذن الوصول للكاميرا
        </Text>
        <TouchableOpacity
          onPress={requestPermission}
          className="bg-pink-500 px-6 py-3 rounded-xl"
        >
          <Text className="text-white font-bold">منح الإذن</Text>
        </TouchableOpacity>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer className="bg-black flex-1 p-0">
      <View className="flex-1">
        <CameraView ref={cameraRef} className="flex-1" facing="back" />

        {/* Overlay Controls */}
        <View className="absolute inset-0 flex justify-between p-4">
          {/* Header */}
          <View className="items-center">
            <Text className="text-white text-2xl font-bold">التقاط صورة</Text>
            <Text className="text-pink-300 text-sm mt-2">اضغط الزر لالتقاط صورة وإرسالها إلى تليجرام</Text>
          </View>

          {/* Bottom Controls */}
          <View className="items-center gap-4">
            {isSending && (
              <View className="bg-black bg-opacity-70 px-6 py-3 rounded-full flex-row items-center gap-2">
                <ActivityIndicator color="#ec4899" size="small" />
                <Text className="text-pink-300 font-bold">جاري الإرسال...</Text>
              </View>
            )}

            <TouchableOpacity
              onPress={handleTakePhoto}
              disabled={isTakingPhoto || isSending}
              className={`w-20 h-20 rounded-full border-4 border-white items-center justify-center ${
                isTakingPhoto || isSending ? 'bg-gray-500 opacity-50' : 'bg-pink-500'
              }`}
            >
              {isTakingPhoto ? (
                <ActivityIndicator color="white" size="large" />
              ) : (
                <Text className="text-white text-3xl">📷</Text>
              )}
            </TouchableOpacity>

            <Text className="text-white text-xs text-center max-w-xs">
              {isSending
                ? 'جاري إرسال الصورة إلى تليجرام...'
                : 'اضغط الزر الكبير لالتقاط الصورة'}
            </Text>
          </View>
        </View>
      </View>
    </ScreenContainer>
  );
}
