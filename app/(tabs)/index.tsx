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
import { AutoSkeletonView } from 'react-native-auto-skeleton';

const HomeScreen = () => {
  const {categories} = useAppSelector(state => state.categories);
  const styles = useThemedStyles(createStyles);
  const [data, setData] = useState<{BANNERS: string[], PROPERTIES: Record<string, any>[], CARS: Record<string, any>[], PHONES: Record<string, any>[]}>();
  const [isLoading, setIsLoading] = useState(true);

  const dispatch = useAppDispatch();

  useEffect(() => {
    const fetchHome = async () => {
      setIsLoading(true);
      try {
        const result = await HomeAPI.getHome();
        setData(result);
      } finally {
        setIsLoading(false);
      }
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
        <AutoSkeletonView isLoading={isLoading}>
          <Banner banners={data?.BANNERS ?? ['', '', '']}/>
        </AutoSkeletonView>

        <AutoSkeletonView isLoading={isLoading}>
          <Section
            title={i18n.t('all_categories')}
            data={categories.length > 0 ? categories : [{}, {}, {}, {}]}
            itemType='category'
          />         
        </AutoSkeletonView>

        <AutoSkeletonView isLoading={isLoading}>
          <Section
            title={i18n.t('cars_for_sale')}
            data={data?.['CARS'] ?? [{}, {}, {}]}
            itemType='listing'
          />
        </AutoSkeletonView>

        <AutoSkeletonView isLoading={isLoading}>
          <Section
            title={i18n.t('properties')}
            data={data?.['PROPERTIES'] ?? [{}, {}, {}]}
            itemType='listing'
          />
        </AutoSkeletonView>

        <AutoSkeletonView isLoading={isLoading}>
          <Section
            title={i18n.t('mobile_phone')}
            data={data?.['PHONES'] ?? [{}, {}, {}]}
            itemType='listing'
          />
        </AutoSkeletonView>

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