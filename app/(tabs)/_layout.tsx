import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Platform, Text } from 'react-native';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColors } from '@/hooks/use-colors';

export default function TabLayout() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const bottomPadding = Platform.OS === 'web' ? 12 : Math.max(insets.bottom, 8);
  const tabBarHeight = 56 + bottomPadding;

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#ec4899',
        tabBarInactiveTintColor: '#9ca3af',
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarStyle: {
          paddingTop: 8,
          paddingBottom: bottomPadding,
          height: tabBarHeight,
          backgroundColor: '#0f172a',
          borderTopColor: '#334155',
          borderTopWidth: 0.5,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'الرئيسية',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 20 }}>🏠</Text>,
          tabBarLabel: 'الرئيسية',
        }}
      />
      <Tabs.Screen
        name="gallery"
        options={{
          title: 'المعرض',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 20 }}>🖼️</Text>,
          tabBarLabel: 'المعرض',
        }}
      />
      <Tabs.Screen
        name="camera"
        options={{
          title: 'الكاميرا',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 20 }}>📷</Text>,
          tabBarLabel: 'الكاميرا',
        }}
      />
      <Tabs.Screen
        name="favorites"
        options={{
          title: 'المفضلة',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 20 }}>❤️</Text>,
          tabBarLabel: 'المفضلة',
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'الإعدادات',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 20 }}>⚙️</Text>,
          tabBarLabel: 'الإعدادات',
        }}
      />
    </Tabs>
  );
}
