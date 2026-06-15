import React, { useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Colors } from '../theme/colors';

const tabs = ['Description', 'Cultural Details', 'Nutrition Details'];

const DescriptionSection: React.FC = () => {
  const [selected, setSelected] = useState(0);

  return (
    <View style={styles.wrapper}>
      {/* Tabs - styled like folder tabs */}
      <View style={styles.tabsContainer}>
        {tabs.map((tab, index) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, selected === index && styles.tabActive]}
            onPress={() => setSelected(index)}
            activeOpacity={0.9}
          >
            <Text
              style={[
                styles.tabText,
                selected === index && styles.tabTextActive,
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Content Box - overlaps the tabs slightly to create the unified look */}
      <View style={styles.contentBox}>
        {selected === 0 && (
          <>
            <Text style={styles.descriptionText}>
              This robust dish showcases black beans paired with flavorful
              smoked and cured meats such as ham and bacon, all seasoned with
              onions, garlic, bay leaves, and coriander. It's health benefits
              are Rich in fiber and protein.
            </Text>

            <View style={styles.metaTable}>
              <View style={styles.metaRow}>
                <Text style={styles.metaLabel}>Country/Origin</Text>
                <Text style={styles.metaValueGreen}>Global</Text>
              </View>
              <View style={styles.metaRow}>
                <Text style={styles.metaLabel}>Region</Text>
                <Text style={styles.metaValueGreen}>International</Text>
              </View>
              <View style={styles.metaRow}>
                <Text style={styles.metaLabel}>Dish Type</Text>
                <Text style={styles.metaValueGreen}>Main Dish</Text>
              </View>
              <View style={styles.metaRow}>
                <Text style={styles.metaLabel}>Dish Texture</Text>
                <Text style={styles.metaValueGreen}>Chewy</Text>
              </View>
            </View>

            <View style={styles.tagsHeader}>
              <Text style={styles.tagsTitle}>Tags</Text>
              <View style={styles.tagsLine} />
            </View>
            <View style={styles.tagsContainer}>
              <View style={styles.tag}>
                <Text style={styles.tagText}>Polyunsaturated fats</Text>
              </View>
              <View style={styles.tag}>
                <Text style={styles.tagText}>Energy Boost</Text>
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
          </>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: 16,
    marginBottom: 12,
  },
  tabsContainer: {
    flexDirection: 'row',
    gap: 4,
    // The active tab will extend down by 16px to slide behind the content box
  },
  tab: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    // Extra bottom padding so it goes behind the box's top curve
    paddingBottom: 26,
    // Pull the content box up over the tabs
    marginBottom: -16,
  },
  tabActive: {
    backgroundColor: '#1A2E1A',
  },
  tabText: {
    color: Colors.lightGray,
    fontFamily: 'Manrope-Medium',
    fontSize: 13,
  },
  tabTextActive: {
    color: '#A6EF67',
    fontFamily: 'Manrope-SemiBold',
  },
  contentBox: {
    backgroundColor: Colors.innerBg,
    borderRadius: 12,
    padding: 16,
    // zIndex ensures the box renders on top of the tabs
    zIndex: 1,
  },
  descriptionText: {
    color: Colors.white,
    fontFamily: 'Manrope-Regular',
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 16,
    opacity: 0.9,
  },
  metaTable: {
    marginBottom: 16,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.borderGray,
  },
  metaLabel: {
    color: Colors.lightGray,
    fontFamily: 'Manrope-Regular',
    fontSize: 13,
  },
  metaValueGreen: {
    color: '#A6EF67',
    fontFamily: 'Manrope-SemiBold',
    fontSize: 13,
  },
  tagsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  tagsTitle: {
    color: Colors.lightGray,
    fontFamily: 'Manrope-Regular',
    fontSize: 14,
  },
  tagsLine: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    backgroundColor: Colors.borderGray,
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
    borderRadius: 8,
  },
  tagText: {
    color: Colors.white,
    fontFamily: 'Manrope-Regular',
    fontSize: 14,
  },
});

export default DescriptionSection;
