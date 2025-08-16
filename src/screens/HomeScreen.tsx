import React from 'react';
import { 
  View, 
  ScrollView, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  Alert,
  SafeAreaView 
} from 'react-native';
import DestinationCard from '../components/DestinationCard';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { useFavorites } from '../context/FavoritesContext';

type HomeScreenNavProp = NativeStackNavigationProp<RootStackParamList, 'MainTabs'>;

type Props = { navigation: HomeScreenNavProp };

export default function HomeScreen({ navigation }: Props) {
  const { addFavorite, favorites } = useFavorites();

  const destinations = [
    { id: '1', name: 'Paris', description: 'The City of Light', image: 'paris-image-url' },
    { id: '2', name: 'Tokyo', description: 'Land of the Rising Sun', image: 'tokyo-image-url' },
    { id: '3', name: 'New York', description: 'The Big Apple', image: 'ny-image-url' },
  ];

  const handleAddToFavorites = (destination: any) => {
    // Check if destination is already in favorites
    const isAlreadyFavorite = favorites.some(fav => fav.id === destination.id);
    
    if (isAlreadyFavorite) {
      Alert.alert(
        "Already in Favorites! ⭐",
        `${destination.name} is already added to your favorites list.`,
        [{ text: "OK", style: "default" }]
      );
    } else {
      addFavorite(destination);
      Alert.alert(
        "Added to Favorites! 🎉",
        `${destination.name} has been successfully added to your favorites.`,
        [{ text: "Great!", style: "default" }]
      );
    }
  };

  const isDestinationFavorite = (destinationId: string) => {
    return favorites.some(fav => fav.id === destinationId);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Explore Destinations</Text>
        <Text style={styles.headerSubtitle}>Discover amazing places around the world</Text>
      </View>
      
      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {destinations.map((dest, index) => (
          <View key={dest.id} style={styles.destinationContainer}>
            <DestinationCard
              id={dest.id}
              name={dest.name}
              onPress={() =>
                navigation.navigate('DestinationDetails', { id: dest.id, name: dest.name })
              }
            />
            
            <TouchableOpacity
              style={[
                styles.favoriteButton,
                isDestinationFavorite(dest.id) && styles.favoriteButtonActive
              ]}
              onPress={() => handleAddToFavorites(dest)}
              activeOpacity={0.7}
            >
              <Text style={[
                styles.favoriteButtonText,
                isDestinationFavorite(dest.id) && styles.favoriteButtonTextActive
              ]}>
                {isDestinationFavorite(dest.id) ? '⭐ Added to Favorites' : '🤍 Add to Favorites'}
              </Text>
            </TouchableOpacity>
          </View>
        ))}
        
        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#6c757d',
    fontWeight: '400',
  },
  scrollContainer: {
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  destinationContainer: {
    marginBottom: 24,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 6,
    overflow: 'hidden',
  },
  favoriteButton: {
    backgroundColor: '#f8f9fa',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
    alignItems: 'center',
    justifyContent: 'center',
  },
  favoriteButtonActive: {
    backgroundColor: '#e8f5e8',
    borderTopColor: '#d4edda',
  },
  favoriteButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#495057',
  },
  favoriteButtonTextActive: {
    color: '#155724',
  },
  bottomSpacing: {
    height: 20,
  },
});