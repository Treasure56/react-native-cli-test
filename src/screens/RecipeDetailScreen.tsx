import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Colors } from '../theme/colors';
import RecipeImageCarousel from '../components/RecipeImageCarousel';
import RecipeHeader from '../components/RecipeHeader';
import AttentionBanner from '../components/AttentionBanner';
import AllergiesSection from '../components/AllergiesSection';
import AllergySwapsBanner from '../components/AllergySwapsBanner';
import DescriptionSection from '../components/DescriptionSection';
import Disclaimer from '../components/Disclaimer';
import BottomActionButtons from '../components/BottomActionButtons';

const RecipeDetailScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        <RecipeImageCarousel onClose={() => {}} />
        <RecipeHeader />
        <AttentionBanner />
        <AllergiesSection />
        <AllergySwapsBanner />
        <DescriptionSection />
        <Disclaimer />
      </ScrollView>
      <BottomActionButtons />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollView: {
    flex: 1,
  },
});

export default RecipeDetailScreen;
