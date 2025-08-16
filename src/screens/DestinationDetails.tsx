import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  Image, 
  TouchableOpacity, 
  SafeAreaView,
  Dimensions,
} from 'react-native';
import { RouteProp, useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../types/navigation';
import Icon from 'react-native-vector-icons/MaterialIcons';

type DetailsRouteProp = RouteProp<RootStackParamList, 'DestinationDetails'>;

type Props = { route: DetailsRouteProp };

const { width } = Dimensions.get('window');

export default function DestinationDetails({ route }: Props) {
  const { id, name } = route.params;
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const navigation = useNavigation();

  // Responsive sizing calculations
  const imageHeight = width * 0.75;
  const arrowSize = Math.min(width * 0.1, 50);
  const indicatorSize = width * 0.02;
  const activeIndicatorSize = width * 0.03;
  const destinationNameSize = width * 0.08;
  const sectionTitleSize = width * 0.06;
  const highlightTextSize = width * 0.04;

  // Mock data
  const getDestinationData = (destinationName: string) => {
    const destinations: any = {
      'Paris': {
        images: [
          'https://images.unsplash.com/photo-1665952175223-214d2a81527a?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
          'https://images.unsplash.com/photo-1549144511-f099e773c147?w=800',
          'https://images.unsplash.com/photo-1431274172761-fca41d930114?w=800'
        ],
        description: 'The City of Light, known for its art, fashion, gastronomy, and culture. Paris is synonymous with romance, elegance, and timeless beauty.',
        highlights: [
          'Eiffel Tower - Iconic iron lattice tower',
          'Louvre Museum - World\'s largest art museum',
          'Notre-Dame Cathedral - Gothic architecture masterpiece',
          'Champs-Élysées - Famous shopping avenue',
          'Montmartre - Artistic district with Sacré-Cœur'
        ],
        bestTime: 'April to June, September to October',
        rating: 4.8,
        reviews: 12453,
        budget: '$150-200 per day',
        duration: '4-7 days recommended'
      },
      'Tokyo': {
        images: [
          'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800',
          'https://images.unsplash.com/photo-1513407030348-c983a97b98d8?w=800',
          'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=800'
        ],
        description: 'A fascinating blend of traditional culture and cutting-edge technology. Tokyo offers everything from ancient temples to futuristic skyscrapers.',
        highlights: [
          'Senso-ji Temple - Ancient Buddhist temple',
          'Shibuya Crossing - World\'s busiest pedestrian crossing',
          'Tokyo Skytree - Tallest structure in Japan',
          'Meiji Shrine - Dedicated to Emperor Meiji',
          'Tsukiji Fish Market - Famous seafood market'
        ],
        bestTime: 'March to May, September to November',
        rating: 4.7,
        reviews: 9876,
        budget: '$120-180 per day',
        duration: '5-8 days recommended'
      },
      'New York': {
        images: [
          'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800',
          'https://images.unsplash.com/photo-1518391846015-55a9cc003b25?w=800',
          'https://images.unsplash.com/photo-1534430480872-3498386e7856?w=800'
        ],
        description: 'The Big Apple never sleeps! A vibrant metropolis filled with world-class museums, Broadway shows, and iconic landmarks.',
        highlights: [
          'Statue of Liberty - Symbol of freedom',
          'Central Park - Urban oasis in Manhattan',
          'Empire State Building - Art Deco skyscraper',
          'Times Square - Bright lights and Broadway',
          'Brooklyn Bridge - Historic suspension bridge'
        ],
        bestTime: 'April to June, September to November',
        rating: 4.6,
        reviews: 15789,
        budget: '$180-250 per day',
        duration: '4-6 days recommended'
      }
    };
    return destinations[destinationName] || destinations['Paris'];
  };

  const destinationData = getDestinationData(name);

  const handleNextImage = () => {
    setCurrentImageIndex(prev => 
      prev === destinationData.images.length - 1 ? 0 : prev + 1
    );
  };

  const handlePrevImage = () => {
    setCurrentImageIndex(prev => 
      prev === 0 ? destinationData.images.length - 1 : prev - 1
    );
  };

  const handleGoBack = () => {
    navigation.goBack();
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push('⭐');
    }
    if (hasHalfStar) {
      stars.push('⭐');
    }
    return stars.join('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Image Gallery */}
        <View style={[styles.imageContainer, { height: imageHeight }]}>
          <Image 
            source={{ uri: destinationData.images[currentImageIndex] }}
            style={styles.mainImage}
            resizeMode="cover"
          />
          
          {/* Navigation Arrows */}
          <TouchableOpacity 
            style={[
              styles.navArrow, 
              styles.leftArrow,
              { 
                width: arrowSize,
                height: arrowSize,
                borderRadius: arrowSize / 2,
                marginTop: -arrowSize / 2
              }
            ]} 
            onPress={handlePrevImage}
          >
            <Icon name="chevron-left" size={arrowSize * 0.6} color="white" />
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[
              styles.navArrow, 
              styles.rightArrow,
              { 
                width: arrowSize,
                height: arrowSize,
                borderRadius: arrowSize / 2,
                marginTop: -arrowSize / 2
              }
            ]} 
            onPress={handleNextImage}
          >
            <Icon name="chevron-right" size={arrowSize * 0.6} color="white" />
          </TouchableOpacity>
          
          {/* Image Indicators */}
          <View style={styles.imageIndicators}>
            {destinationData.images.map(( index: number) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.indicator,
                  { 
                    width: currentImageIndex === index ? activeIndicatorSize : indicatorSize,
                    height: currentImageIndex === index ? activeIndicatorSize : indicatorSize,
                    borderRadius: currentImageIndex === index ? activeIndicatorSize / 2 : indicatorSize / 2,
                  },
                  currentImageIndex === index && styles.activeIndicator
                ]}
                onPress={() => setCurrentImageIndex(index)}
              />
            ))}
          </View>
          
          <View style={styles.imageOverlay}>
            <Text style={[styles.destinationName, { fontSize: destinationNameSize }]}>
              {name}
            </Text>
          </View>
        </View>

        {/* Content */}
        <View style={[styles.content, { padding: width * 0.05 }]}>
          {/* Rating and Reviews */}
          <View style={styles.ratingContainer}>
            <Text style={styles.stars}>{renderStars(destinationData.rating)}</Text>
            <Text style={styles.rating}>{destinationData.rating}</Text>
            <Text style={styles.reviews}>({destinationData.reviews.toLocaleString()} reviews)</Text>
          </View>

          {/* Description */}
          <Text style={[styles.description, { fontSize: highlightTextSize }]}>
            {destinationData.description}
          </Text>

          {/* Quick Info Cards */}
          <View style={[styles.infoGrid, { marginBottom: width * 0.03 }]}>
            <View style={styles.infoCard}>
              <Text style={styles.infoLabel}>Best Time</Text>
              <Text style={styles.infoValue}>{destinationData.bestTime}</Text>
            </View>
            <View style={styles.infoCard}>
              <Text style={styles.infoLabel}>Duration</Text>
              <Text style={styles.infoValue}>{destinationData.duration}</Text>
            </View>
          </View>

          <View style={[styles.infoGrid, { marginBottom: width * 0.03 }]}>
            <View style={styles.infoCard}>
              <Text style={styles.infoLabel}>Budget</Text>
              <Text style={styles.infoValue}>{destinationData.budget}</Text>
            </View>
            <View style={styles.infoCard}>
              <Text style={styles.infoLabel}>Destination ID</Text>
              <Text style={styles.infoValue}>#{id}</Text>
            </View>
          </View>

          {/* Highlights */}
          <View style={[styles.section, { marginTop: width * 0.08 }]}>
            <Text style={[styles.sectionTitle, { fontSize: sectionTitleSize }]}>
              Must-Visit Attractions
            </Text>
            {destinationData.highlights.map((highlight: string, index: number) => (
              <View key={index} style={styles.highlightItem}>
                <Text style={[styles.highlightBullet, { fontSize: highlightTextSize }]}>📍</Text>
                <Text style={[styles.highlightText, { fontSize: highlightTextSize }]}>
                  {highlight}
                </Text>
              </View>
            ))}
          </View>

          {/* Go Back Button */}
          <TouchableOpacity 
            style={[
              styles.goBackButton, 
              { 
                marginTop: width * 0.06,
                paddingVertical: width * 0.04,
                borderRadius: width * 0.03
              }
            ]} 
            onPress={handleGoBack}
          >
            <Text style={[styles.goBackButtonText, { fontSize: highlightTextSize * 1.1 }]}>
              ← Go Back
            </Text>
          </TouchableOpacity>

          <View style={{ height: width * 0.05 }} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  imageContainer: {
    position: 'relative',
  },
  mainImage: {
    width: '100%',
    height: '100%',
  },
  navArrow: {
    position: 'absolute',
    top: '50%',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  leftArrow: {
    left: 10,
  },
  rightArrow: {
    right: 10,
  },
  imageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  destinationName: {
    fontWeight: 'bold',
    color: '#ffffff',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  imageIndicators: {
    position: 'absolute',
    bottom: 20,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  indicator: {
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    marginHorizontal: 4,
  },
  activeIndicator: {
    backgroundColor: '#ffffff',
  },
  content: {
    backgroundColor: '#ffffffff',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  stars: {
    marginRight: 8,
  },
  rating: {
    fontWeight: 'bold',
    color: '#2c3e50',
    marginRight: 8,
  },
  reviews: {
    color: '#6c757d',
  },
  description: {
    lineHeight: 24,
    color: '#495057',
    marginBottom: 24,
    textAlign: 'justify',
  },
  infoGrid: {
    flexDirection: 'row',
    gap: 12,
    },
  infoCard: {
    flex: 1,
    backgroundColor: '#cfd3d79d',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#b2b4b6ff',

  },
  infoLabel: {
    fontWeight: '600',
    color: '#6c757d',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  infoValue: {
    fontWeight: '600',
    color: '#2c3e50',
    
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 16,
  },
  highlightItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  highlightBullet: {
    marginRight: 12,
    marginTop: 2,
    fontSize: 18,
    color: '#495057',
  
  },
  highlightText: {
    flex: 1,
    lineHeight: 22,
    color: '#495057',
  },
  goBackButton: {
    backgroundColor: '#787e84ff',
    alignItems: 'center',
    elevation: 6,
  },
  goBackButtonText: {
    fontWeight: 'bold',
    color: '#ffffff',
  },
});