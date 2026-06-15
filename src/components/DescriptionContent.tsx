import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { Colors } from '../theme/colors';

const DescriptionContent: React.FC = () => {
  return (
    <View style={styles.container}>
      {/* Description Text */}
      <Text style={styles.descriptionText}>
        This robust dish showcases black beans paired with flavorful smoked and
        cured meats such as ham and bacon, all seasoned with onions, garlic, bay
        leaves, and coriander. It's health benefits are Rich in fiber and
        protein.
      </Text>

      {/* Metadata Table */}
      <View style={styles.metaTable}>
        <View style={styles.metaRow}>
          <Text style={styles.metaLabel}>Country/Origin</Text>
          <Text style={styles.metaValueGold}>Global</Text>
        </View>
        <View style={styles.metaRow}>
          <Text style={styles.metaLabel}>Region</Text>
          <Text style={styles.metaValueGold}>International</Text>
        </View>
        <View style={styles.metaRow}>
          <Text style={styles.metaLabel}>Dish Type</Text>
          <Text style={styles.metaValueGold}>Main Dish</Text>
        </View>
        <View style={styles.metaRow}>
          <Text style={styles.metaLabel}>Dish Texture</Text>
          <Text style={styles.metaValueGold}>Chewy</Text>
        </View>
      </View>

      <Text style={styles.tagsTitle}>Tags</Text>
      <View style={styles.tagsContainer}>
        <View style={styles.tag}>
          <Text style={styles.tagText}>Polyunsaturated fats</Text>
        </View>
        <View style={styles.tag}>
          <Text style={styles.tagText}>Polyunsaturated fats</Text>
        </View>
        <View style={styles.tag}>
          <Text style={styles.tagText}>Magnesium</Text>
        </View>
        <View style={styles.tag}>
          <Text style={styles.tagText}>Heart Healthy</Text>
        </View>
        <View style={styles.tag}>
          <Text style={styles.tagText}>Vegetarian</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    backgroundColor: Colors.innerBg,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  descriptionText: {
    color: Colors.white,
    fontFamily: 'Manrope-Regular',
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 16,
    letterSpacing: 16,
  },
  metaTable: {
    marginBottom: 16,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.borderGray,
  },
  metaLabel: {
    color: Colors.lightergray,
    fontFamily: 'Manrope-Regular',
    fontSize: 14,
  },
  metaValueGold: {
    color: Colors.gold,
    fontFamily: 'Manrope-SemiBold',
    fontSize: 14,
  },
  tagsTitle: {
    color: Colors.white,
    fontFamily: 'Manrope-SemiBold',
    fontSize: 14,
    marginBottom: 10,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    backgroundColor: Colors.background,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  tagText: {
    color: Colors.white,
    fontFamily: 'Manrope-Regular',
    fontSize: 12,
  },
});

export default DescriptionContent;
