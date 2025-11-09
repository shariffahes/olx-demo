import { Banner } from '@/components/ui/core/Banner';
import { Input } from '@/components/ui/core/input';
import { Section } from '@/components/ui/Section';
import { Theme } from '@/constants/theme';
import { useThemedStyles } from '@/contexts';
import { useAppDispatch, useAppSelector } from '@/hooks/hooks';
import { i18n } from '@/i18n/i18n';
import { HomeAPI } from '@/services/endpoints';
import { fetchCategories } from '@/store/slices/categoriesSlice';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

const HomeScreen = () => {
  const {categories} = useAppSelector(state => state.categories);
  const styles = useThemedStyles(createStyles); 
  const [data, setData] = useState<{BANNERS: string[], PROPERTIES: Record<string, any>[], CARS: Record<string, any>[], PHONES: Record<string, any>[]}>();

  const dispatch = useAppDispatch();
  
  useEffect(() => {
    const fetchHome = async () => {
      const result = await HomeAPI.getHome();
      setData(result);
    }
    fetchHome();
    dispatch(fetchCategories());
  }, [dispatch]);

  return (
    <View>

      <View style={styles.headerContainer}>
        <View style={styles.upperContainer}>
          <View style={styles.flexRow}>
            <MaterialIcons name='location-pin' size={22}/>
            <Pressable style={styles.flexRow}>
              <Text style={styles.font}>{i18n.t('lebanon')}</Text>
              <MaterialIcons name='expand-more' size={22}/>
            </Pressable>
          </View>
          <MaterialIcons name='notifications-none' size={28}/>
        </View>
        <View>
          <Input
            placeholder='What are you looking for?'
            icon={<MaterialIcons name='search' size={24} color='#888' />}
          />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.contentStyle}>
        <Banner banners={data?.BANNERS ?? []}/>

        <Section
          title='All Categories'
          data={categories}
          itemType='category'
        />
        <Section
          title='Cars for Sale'
          data={data?.['CARS'] ?? []}
          itemType='listing'
        />
        <Section
          title='International Properties'
          data={data?.['PROPERTIES'] ?? []}
          itemType='listing'
        />
        <Section
          title='Mobile Phones'
          data={data?.['PHONES'] ?? []}
          itemType='listing'
        />
  
      </ScrollView>
    </View>
  );
}

const createStyles = ({ spacing, typography}: Theme) => {
  return StyleSheet.create({
    flexRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
    },
    headerContainer: {
      gap: spacing.md,
      paddingHorizontal: spacing.md,
      paddingBottom: spacing.md,
    },
    upperContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    font: {
      fontWeight: typography.weights.bold,
    },
    contentStyle: {
      gap: spacing.lg,
      paddingBottom: 125,
    },
  });
};

export default HomeScreen;