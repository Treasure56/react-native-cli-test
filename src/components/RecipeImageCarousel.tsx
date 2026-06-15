import React, { useState } from 'react';
import { View, Image, StyleSheet, TouchableOpacity, Text } from 'react-native';
import PagerView from 'react-native-pager-view';
import { Colors } from '../theme/colors';

type RecipeImageCarouselProps = {
  onClose?: () => void;
};

const PAGES_COUNT = 3;

const RecipeImageCarousel: React.FC<RecipeImageCarouselProps> = ({
  onClose,
}) => {
  const [activePage, setActivePage] = useState(0);

  return (
    <View style={styles.container}>
      <PagerView
        style={styles.pagerView}
        initialPage={0}
        onPageSelected={e => setActivePage(e.nativeEvent.position)}
      >
        {Array.from({ length: PAGES_COUNT }).map((_, index) => (
          <View key={index} style={styles.page}>
            <Image
              source={require('../../assets/images/image.png')}
              style={styles.image}
              resizeMode="cover"
            />
          </View>
        ))}
      </PagerView>

      {/* Close Button */}
      <TouchableOpacity style={styles.closeButton} onPress={onClose}>
        <Text style={styles.closeIcon}>✕</Text>
      </TouchableOpacity>

      {/* Bottom Overlay (Badge & Pagination) */}
      <View style={styles.badgeContainer}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Energy-Boost</Text>
        </View>

        <View style={styles.dotsContainer}>
          {Array.from({ length: PAGES_COUNT }).map((_, index) => (
            <View
              key={index}
              style={[styles.dot, activePage === index && styles.dotActive]}
            />
          ))}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    aspectRatio: 813 / 550,
    position: 'relative',
    overflow: 'hidden',
  },
  pagerView: {
    flex: 1,
  },
  page: {
    flex: 1,
  },
  image: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  closeButton: {
    position: 'absolute',
    top: 80,
    right: 16,
    width: 45,
    height: 45,
    borderRadius: 57.27,
    backgroundColor: '#262626',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    color: Colors.white,
    fontFamily: 'Manrope-SemiBold',
    fontSize: 14,
  },
  closeIcon: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
  badgeContainer: {
    position: 'absolute',
    bottom: 12,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  badge: {
    backgroundColor: Colors.greenBg,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },
  badgeText: {
    color: Colors.greenText,
    fontFamily: 'Manrope-Medium',
    fontSize: 14,
  },
  dotsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#121212',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#4D4D4D',
  },
  dotActive: {
    backgroundColor: '#A6EF67',
  },
});

export default RecipeImageCarousel;
