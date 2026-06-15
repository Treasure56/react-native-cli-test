import React from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Colors } from '../theme/colors';
import { HeartOutlineIcon, TimeIcon, CookingIcon, KcalIcon } from './icons/icons';

const RecipeHeader: React.FC = () => {
  return (
    <View style={styles.container}>
      {/* Title Row */}
      <View style={styles.titleRow}>
        <Text style={styles.title}>Lemon herb grilled salad</Text>
        <TouchableOpacity style={styles.heartButton}>
          <HeartOutlineIcon size={20} color={Colors.white} />
        </TouchableOpacity>
      </View>

      {/* Meta Info Row */}
      <View style={styles.metaLabelsRow}>
        <Text style={styles.metaLabel}>Preparation</Text>
        <Text style={styles.metaLabel}>Cooking</Text>
        <Text style={styles.metaLabel}>Calories per serving</Text>
      </View>
      <View style={styles.metaRow}>
        <View style={styles.metaItem}>
          <TimeIcon size={16} color={Colors.white} />
          <Text style={styles.metaValue}>10 mins</Text>
        </View>
        <View style={styles.metaItem}>
          <CookingIcon size={16} color={Colors.white} />
          <Text style={styles.metaValue}>10 mins</Text>
        </View>
        <View style={styles.metaItem}>
          <KcalIcon size={16} color={Colors.white} />
          <Text style={styles.metaValue}>1020 Kcal</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  title: {
    color: Colors.white,
    fontFamily: 'Manrope-Regular',
    fontSize: 24,
    flex: 1,
    marginRight: 12,
  },
  heartButton: {
    width: 40,
    height: 40,
    borderRadius: 100,
    backgroundColor: '#353535',
    justifyContent: 'center',
    alignItems: 'center',
  },
  metaLabelsRow: {
    flexDirection: 'row',
    marginBottom: 4,
    gap: 24,
  },
  metaLabel: {
    color: Colors.lightGray,
    fontFamily: 'Manrope-SemiBold',
    fontSize: 11,
  },
  metaRow: {
    flexDirection: 'row',
    gap: 24,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaValue: {
    color: Colors.white,
    fontFamily: 'Manrope-Medium',
    fontSize: 14,
  },
});

export default RecipeHeader;
