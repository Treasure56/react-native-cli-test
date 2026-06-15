import React, { useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Colors } from '../theme/colors';
import { AlertCircleOutlineIcon, ChevronDownIcon } from './icons/icons';

const AttentionBanner: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.headerRow}
        activeOpacity={0.7}
        onPress={() => setIsExpanded(!isExpanded)}
      >
        <AlertCircleOutlineIcon size={16} color={Colors.gold} />
        <Text style={styles.text}>
          Items in this recipe that needs attention
        </Text>
        <ChevronDownIcon
          size={18}
          color={Colors.gold}
          style={isExpanded ? { transform: [{ rotate: '180deg' }] } : undefined}
        />
      </TouchableOpacity>

      {isExpanded && (
        <View style={styles.expandedContent}>
          {/* Items List Box */}
          <View style={styles.itemsBox}>
            <View style={styles.listItem}>
              <View style={styles.itemLeft}>
                <View style={[styles.dot, { backgroundColor: '#E54B4B' }]} />
                <Text style={styles.itemName}>Chicken breast</Text>
              </View>
              <Text style={[styles.itemDays, { color: '#E54B4B' }]}>1 day</Text>
            </View>

            <View style={styles.listItem}>
              <View style={styles.itemLeft}>
                <View style={[styles.dot, { backgroundColor: Colors.gold }]} />
                <Text style={styles.itemName}>Mixed greens</Text>
              </View>
              <Text style={styles.itemDays}>2 days</Text>
            </View>

            <View style={styles.listItem}>
              <View style={styles.itemLeft}>
                <View style={[styles.dot, { backgroundColor: Colors.gold }]} />
                <Text style={styles.itemName}>Lemon</Text>
              </View>
              <Text style={styles.itemDays}>3 days</Text>
            </View>

            <Text style={styles.moreText}>+ 5 more</Text>
          </View>

          {/* Action Buttons */}
          <View style={styles.buttonsRow}>
            <TouchableOpacity style={styles.actionButton}>
              <Svg width={18} height={18} viewBox="17 14 17 20" fill="none">
                <Path
                  d="M33 22.3334H18M28.8333 15.6667V19M22.1667 15.6667V19M22 32.3334H29C30.4001 32.3334 31.1002 32.3334 31.635 32.0609C32.1054 31.8212 32.4878 31.4387 32.7275 30.9683C33 30.4335 33 29.7335 33 28.3334V21.3334C33 19.9332 33 19.2332 32.7275 18.6984C32.4878 18.228 32.1054 17.8455 31.635 17.6058C31.1002 17.3334 30.4001 17.3334 29 17.3334H22C20.5999 17.3334 19.8998 17.3334 19.365 17.6058C18.8946 17.8455 18.5122 18.228 18.2725 18.6984C18 19.2332 18 19.9332 18 21.3334V28.3334C18 29.7335 18 30.4335 18.2725 30.9683C18.5122 31.4387 18.8946 31.8212 19.365 32.0609C19.8998 32.3334 20.5999 32.3334 22 32.3334Z"
                  stroke="#CECFD2"
                  strokeWidth="1.66667"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Svg>
              <Text style={styles.buttonText} numberOfLines={1} adjustsFontSizeToFit>
                Plan for tonight
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.buttonText} numberOfLines={1} adjustsFontSizeToFit>
                Manage Pantry
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginBottom: 16,
    backgroundColor: Colors.innerBg,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#353535',
    padding: 16,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  text: {
    color: Colors.gold,
    fontFamily: 'Manrope-Medium',
    fontSize: 14,
    flex: 1,
  },
  expandedContent: {
    marginTop: 16,
  },
  itemsBox: {
    backgroundColor: Colors.background,
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  itemName: {
    color: Colors.white,
    fontFamily: 'Manrope-Regular',
    fontSize: 14,
  },
  itemDays: {
    color: Colors.lightergray,
    fontFamily: 'Manrope-Regular',
    fontSize: 14,
  },
  moreText: {
    color: '#A6EF67',
    fontFamily: 'Manrope-Medium',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
  },
  buttonsRow: {
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'space-between',
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: '#353535',
    backgroundColor: '#181818',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 100,
  },
  buttonText: {
    color: Colors.lightergray,
    fontFamily: 'Manrope-Medium',
    fontSize: 14,
    flexShrink: 1,
  },
});

export default AttentionBanner;
