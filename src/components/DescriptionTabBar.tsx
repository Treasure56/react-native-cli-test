import React, { useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Colors } from '../theme/colors';

const tabs = ['Description', 'Cultural Details', 'Nutrition Details'];

interface DescriptionTabBarProps {
  activeTab?: number;
  onTabChange?: (index: number) => void;
}

const DescriptionTabBar: React.FC<DescriptionTabBarProps> = ({
  activeTab = 0,
  onTabChange,
}) => {
  const [selected, setSelected] = useState(activeTab);

  const handlePress = (index: number) => {
    setSelected(index);
    onTabChange?.(index);
  };

  return (
    <View style={styles.container}>
      {tabs.map((tab, index) => (
        <TouchableOpacity
          key={tab}
          style={[styles.tab, selected === index && styles.tabActive]}
          onPress={() => handlePress(index)}
          activeOpacity={0.7}
        >
          <Text
            style={[styles.tabText, selected === index && styles.tabTextActive]}
          >
            {tab}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 2,
    gap: 4,
  },
  tab: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabActive: {
    borderBottomColor: Colors.gold,
  },
  tabText: {
    color: Colors.lightGray,
    fontFamily: 'Manrope-Medium',
    fontSize: 14,
  },
  tabTextActive: {
    color: Colors.white,
    fontFamily: 'Manrope-Medium',
  },
});

export default DescriptionTabBar;
