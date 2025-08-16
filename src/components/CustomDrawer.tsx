import React from 'react';
import { View, Image, Text, StyleSheet, Platform } from 'react-native';
import { DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import theme from '../theme/theme';

const CustomDrawerContent = (props: any) => (
  <DrawerContentScrollView {...props} contentContainerStyle={styles.drawerContainer}>
    <View style={styles.drawerHeader}>
      <Image 
        source={{ uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80' }}
        style={styles.drawerProfileImage}
      />
      <Text style={styles.drawerProfileName}>Ali Raza</Text>
      <Text style={styles.drawerProfileEmail}>demo123@example.com</Text>
    </View>
    <DrawerItemList {...props} />
  </DrawerContentScrollView>
);

const styles = StyleSheet.create({
  drawerContainer: { flex: 1 },
  drawerHeader: {
    padding: 20,
    paddingTop: Platform.OS === 'android' ? 40 : 20,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
    marginBottom: 10,
  },
  drawerProfileImage: { width: 80, height: 80, borderRadius: 40, marginBottom: 15, alignSelf: 'center' },
  drawerProfileName: { fontSize: 18, fontWeight: '600', color: theme.text, textAlign: 'center', marginBottom: 5 },
  drawerProfileEmail: { fontSize: 14, color: theme.textSecondary, textAlign: 'center' },
});

export default CustomDrawerContent;
