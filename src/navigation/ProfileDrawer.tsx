import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import Icon from 'react-native-vector-icons/MaterialIcons';
import theme from '../theme/theme';
import ProfileScreen from '../screens/ProfileScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import SettingsScreen from '../screens/SettingsScreen';
import CustomDrawerContent from '../components/CustomDrawer'; // ✅ Make sure the name matches your file
import { DrawerParamList } from '../types/navigation';

const Drawer = createDrawerNavigator<DrawerParamList>();

function ProfileDrawerNavigator() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        drawerStyle: { backgroundColor: theme.surface, width: 280 },
        drawerActiveTintColor: theme.primary,
        drawerInactiveTintColor: theme.textSecondary,
        drawerActiveBackgroundColor: 'rgba(0, 123, 255, 0.38)',
        drawerLabelStyle: { fontSize: 16, fontWeight: '500', marginLeft: -3 },
        headerStyle: { backgroundColor: theme.surface, elevation: 0, shadowOpacity: 0 },
        headerTintColor: theme.text,
        headerTitleAlign: 'center',
      }}
    >
      <Drawer.Screen 
        name="Profile" 
        component={ProfileScreen}
        options={{ 
          title: 'My Profile', 
          drawerIcon: ({ color, size }) => <Icon name="person" size={size} color={color} /> 
        }}
      />
      <Drawer.Screen 
        name="Favorites" 
        component={FavoritesScreen}
        options={{ 
          title: 'My Favorites', 
          drawerIcon: ({ color, size }) => <Icon name="favorite" size={size} color={color} /> 
        }}
      />
      <Drawer.Screen 
        name="Settings" 
        component={SettingsScreen}
        options={{ 
          title: 'Settings', 
          drawerIcon: ({ color, size }) => <Icon name="settings" size={size} color={color} /> 
        }}
      />
    </Drawer.Navigator>
  );
}

export default ProfileDrawerNavigator;
