import React from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Colors } from '../theme/colors';
import { ArrowRightLeftIcon, ArrowForwardIcon } from './icons/icons';

const AllergySwapsBanner: React.FC = () => {
  return (
    <TouchableOpacity style={styles.container} activeOpacity={0.7}>
      <View style={styles.row}>
        <ArrowRightLeftIcon size={20} color={Colors.greenText} />
        <Text style={styles.text}>Allergy-safe swaps</Text>
        <ArrowForwardIcon size={20} color={Colors.greenText} />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginBottom: 16,
    paddingVertical: 12,
    paddingHorizontal: 12,
    backgroundColor: Colors.greenBg,
    borderRadius: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  text: {
    color: Colors.greenText,
    fontFamily: 'Manrope-SemiBold',
    fontSize: 16,
    flex: 1,
  },
});

export default AllergySwapsBanner;
