import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { Colors } from '../theme/colors';

const AllergiesSection: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Allergies</Text>
      <View style={styles.tagsRow}>
        <View style={styles.tag}>
          <Text style={styles.tagText}>Peanut</Text>
        </View>
        <View style={styles.tag}>
          <Text style={styles.tagText}>Milk</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  title: {
    color: Colors.lightGray,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  tagsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  tag: {
    backgroundColor: Colors.warning,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: Colors.gold,
  },
  tagText: {
    color: Colors.gold,
    fontSize: 14,
    fontWeight: '500',
  },
});

export default AllergiesSection;
