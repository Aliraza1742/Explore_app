import React from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  ImageBackground, 
  Dimensions 
} from 'react-native';

type Props = {
  name: string;
  id: string;
  onPress: () => void;
};

export default function DestinationCard({ name, id, onPress }: Props) {
  const getDestinationInfo = (destinationName: string) => {
    const destinations: any = {
      'Paris': {
        image: 'https://images.unsplash.com/photo-1431274172761-fca41d930114?w=800',
        subtitle: 'The City of Light',
        rating: '4.8',
        highlights: 'Eiffel Tower • Louvre • Notre-Dame',
        gradient: ['rgba(74, 144, 226, 0.8)', 'rgba(143, 148, 251, 0.8)']
      },
      'Tokyo': {
        image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80',
        subtitle: 'Land of Rising Sun',
        rating: '4.7',
        highlights: 'Shibuya • Senso-ji • Tokyo Skytree',
        gradient: ['rgba(255, 94, 77, 0.8)', 'rgba(255, 154, 0, 0.8)']
      },
      'New York': {
        image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80',
        subtitle: 'The Big Apple',
        rating: '4.6',
        highlights: 'Times Square • Central Park • Statue of Liberty',
        gradient: ['rgba(67, 206, 162, 0.8)', 'rgba(24, 90, 157, 0.8)']
      }
    };
    return destinations[destinationName] || destinations['Paris'];
  };

  const destinationInfo = getDestinationInfo(name);

  return (
    <TouchableOpacity 
      style={styles.cardContainer} 
      onPress={onPress}
      activeOpacity={0.95}
    >
      <ImageBackground
        source={{ uri: destinationInfo.image }}
        style={styles.backgroundImage}
        imageStyle={styles.imageStyle}
      >
        {/* Gradient Overlay */}
        <View 
          style={[
            styles.gradientOverlay,
            { 
              backgroundColor: destinationInfo.gradient[0] // Fallback for gradient
            }
          ]} 
        />
        
        {/* Content */}
        <View style={styles.content}>
          {/* Top Section - Rating Badge */}
          <View style={styles.topSection}>
            <View style={styles.ratingBadge}>
              <Text style={styles.ratingText}>⭐ {destinationInfo.rating}</Text>
            </View>
          </View>

          {/* Bottom Section - Main Content */}
          <View style={styles.bottomSection}>
            <View style={styles.textContent}>
              <Text style={styles.destinationName}>{name}</Text>
              <Text style={styles.subtitle}>{destinationInfo.subtitle}</Text>
              <Text style={styles.highlights}>{destinationInfo.highlights}</Text>
            </View>
            
            <View style={styles.actionSection}>
              <View style={styles.idBadge}>
                <Text style={styles.idText}>#{id}</Text>
              </View>
              <TouchableOpacity style={styles.exploreButton} onPress={onPress}>
                <Text style={styles.exploreButtonText}>Explore</Text>
                <Text style={styles.arrowIcon}>→</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    marginBottom: 0, // Remove margin since parent handles spacing
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  backgroundImage: {
    width: '100%',
    height: 200,
    justifyContent: 'space-between',
  },
  imageStyle: {
    borderRadius: 16,
  },
  gradientOverlay: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 16,
  },
  content: {
    flex: 1,
    padding: 16,
    justifyContent: 'space-between',
  },
  topSection: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  ratingBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2c3e50',
  },
  bottomSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  textContent: {
    flex: 1,
    marginRight: 12,
  },
  destinationName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 8,
    fontWeight: '500',
  },
  highlights: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    lineHeight: 16,
  },
  actionSection: {
    alignItems: 'flex-end',
  },
  idBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  idText: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '500',
  },
  exploreButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  exploreButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
    marginRight: 6,
  },
  arrowIcon: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#007bff',
  },
});