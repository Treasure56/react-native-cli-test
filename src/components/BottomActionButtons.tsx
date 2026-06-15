import React from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Colors } from '../theme/colors';

interface BottomActionButtonsProps {
  onLogMeal?: () => void;
  onStartCooking?: () => void;
}

const BottomActionButtons: React.FC<BottomActionButtonsProps> = ({
  onLogMeal,
  onStartCooking,
}) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.logButton}
        onPress={onLogMeal}
        activeOpacity={0.7}
      >
        <Text style={styles.logButtonText}>Log this meal</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.cookButton}
        onPress={onStartCooking}
        activeOpacity={0.7}
      >
        <Text style={styles.cookButtonText}>Start Cooking</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingBottom: 28,
    gap: 12,
  },
  logButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 35,
    borderWidth: 1.5,
    borderColor: Colors.innerBg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logButtonText: {
    color: Colors.lightergray,
    fontFamily: 'Manrope-SemiBold',
    fontSize: 15,
  },
  cookButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 28,
    backgroundColor: Colors.greenText,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cookButtonText: {
    color: Colors.greenBg,
    fontFamily: 'Manrope-Bold',
    fontSize: 15,
  },
});

export default BottomActionButtons;
