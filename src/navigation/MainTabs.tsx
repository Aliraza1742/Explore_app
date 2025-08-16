import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Platform } from 'react-native';
import theme from '../theme/theme';
import HomeScreen from '../screens/HomeScreen';
import ProfileDrawerNavigator from './ProfileDrawer';
import { MainTabParamList } from '../types/navigation';

const Tab = createBottomTabNavigator<MainTabParamList>();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          const icons: Record<string, string> = { Home: 'home', ProfileTab: 'person' };
          return <Icon name={icons[route.name] || 'help'} size={size} color={color} />;
        },
        tabBarActiveTintColor: theme.tabBarActive,
        tabBarInactiveTintColor: theme.tabBarInactive,
        tabBarStyle: {
          backgroundColor: theme.surface,
          borderTopColor: theme.border,
          height: Platform.OS === 'ios' ? 85 : 65,
        },
        headerStyle: { backgroundColor: theme.surface, elevation: 0 },
        headerTintColor: theme.text,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ headerTitle: 'Discover Destinations' }} />
      <Tab.Screen name="ProfileTab" component={ProfileDrawerNavigator} options={{ headerShown: false, title: 'Profile' }} />
    </Tab.Navigator>
  );
}

export default MainTabs;
