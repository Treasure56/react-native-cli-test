import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { Colors } from '../theme/colors';
import { InfoCircleOutlineIcon } from './icons/icons';

const Disclaimer: React.FC = () => {
  return (
    <View style={styles.container}>
      <InfoCircleOutlineIcon
        size={16}
        color={Colors.lightGray}
        style={styles.icon}
      />
      <Text style={styles.text}>
        This recipe uses certain ingredients in smaller, portion controlled
        amounts. The health benefits apply to one serving only, and all
        ingredients should be consumed in moderation.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingBottom: 16,
    gap: 8,
    alignItems: 'flex-start',
  },
  icon: {
    marginTop: 2,
  },
  text: {
    color: Colors.lightergray,
    fontFamily: 'Manrope-Regular',
    fontSize: 14,
    lineHeight: 20,
    flex: 1,
  },
});

export default Disclaimer;
