import 'react-native-gesture-handler';
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import { StoreProvider } from './src/state/store';
import { colors } from './src/theme';

import HomeScreen from './src/screens/HomeScreen';
import ReadinessScreen from './src/screens/ReadinessScreen';
import WhiteboardScreen from './src/screens/WhiteboardScreen';
import ExerciseDetailScreen from './src/screens/ExerciseDetailScreen';
import LiveWorkoutScreen from './src/screens/LiveWorkoutScreen';
import HistoryScreen from './src/screens/HistoryScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import LogResultScreen from './src/screens/LogResultScreen';

const Stack = createNativeStackNavigator();
const Tabs = createBottomTabNavigator();

const navTheme = {
  ...DefaultTheme,
  dark: true,
  colors: {
    ...DefaultTheme.colors,
    background: colors.bg,
    card: colors.surface,
    text: colors.text,
    border: colors.border,
    primary: colors.primary,
  },
};

function TabIcon({ glyph, focused }) {
  return (
    <Text style={{ fontSize: 20, opacity: focused ? 1 : 0.55 }}>{glyph}</Text>
  );
}

function MainTabs() {
  return (
    <Tabs.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          height: 64,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
      }}
    >
      <Tabs.Screen name="Home" component={HomeScreen}
        options={{ tabBarIcon: p => <TabIcon glyph="🏠" {...p} /> }} />
      <Tabs.Screen name="WOD" component={WhiteboardScreen}
        options={{ tabBarIcon: p => <TabIcon glyph="📋" {...p} /> }} />
      <Tabs.Screen name="History" component={HistoryScreen}
        options={{ tabBarIcon: p => <TabIcon glyph="📊" {...p} /> }} />
      <Tabs.Screen name="Settings" component={SettingsScreen}
        options={{ tabBarIcon: p => <TabIcon glyph="⚙️" {...p} /> }} />
    </Tabs.Navigator>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <NavigationContainer theme={navTheme}>
        <StatusBar style="light" />
        <Stack.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: colors.bg },
            headerTitleStyle: { color: colors.text, fontWeight: '700' },
            headerTintColor: colors.primary,
            contentStyle: { backgroundColor: colors.bg },
          }}
        >
          <Stack.Screen name="Main" component={MainTabs} options={{ headerShown: false }} />
          <Stack.Screen name="Readiness" component={ReadinessScreen} options={{ title: 'Tagesform' }} />
          <Stack.Screen name="ExerciseDetail" component={ExerciseDetailScreen} options={{ title: 'Übung' }} />
          <Stack.Screen name="LiveWorkout" component={LiveWorkoutScreen} options={{ title: 'Live Training' }} />
          <Stack.Screen name="LogResult" component={LogResultScreen} options={{ title: 'Training erfasst' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </StoreProvider>
  );
}
