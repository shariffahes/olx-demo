import { Banner } from '@/components/ui/core/Banner';
import { Input } from '@/components/ui/core/input';
import { Section } from '@/components/ui/Section';
import { useAppDispatch, useAppSelector } from '@/hooks/hooks';
import { fetchCategories } from '@/store/slices/categoriesSlice';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
const HomeScreen = () => {
  const {categories} = useAppSelector(state => state.categories);
  const router = useRouter();

  const dispatch = useAppDispatch();
  
  useEffect(() => {
    dispatch(fetchCategories());
  }, []);

  return (
    <View>
      <View style={styles.headerContainer}>
        <View style={styles.headerWrapper}>
          <View style={styles.flexRow}>
            <MaterialIcons name='location-pin' size={22}/>
            <Pressable style={styles.flexRow}>
              <Text style={styles.font}>Lebanon</Text>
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
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{gap: 16, paddingBottom: 125}}>
        <View>
          <Banner />
        </View>

        <View>
          <Section
            title='All Categories'
            data={categories}
            itemType='category'
          />
        </View>

        <View>
          <Section
            title='International Properties'
            data={[{label: 'mobile phones', image: ''}, {label: 'property for sale'}]}
            itemType='listing'
          />
        </View>


        <View>
          <Section
            title='Cars for Sale'
            data={[{label: 'mobile phones', image: ''}, {label: 'property for sale'}]}
            itemType='listing'
          />
        </View>

        <View>
          <Section
            title='Mobile Phones'
            data={[{label: 'mobile phones', image: ''}, {label: 'property for sale'}]}
            itemType='listing'
          />
        </View>
      </ScrollView>
      <Pressable onPress={() => {
        router.navigate('/ads')
      }} style={{bottom: 120, alignSelf: 'center', flexDirection: 'row', alignItems: 'center', position: 'absolute', backgroundColor: 'gold', padding: 8, paddingHorizontal: 12, borderRadius: 30, gap: 4}}>
        <MaterialIcons name='add' size={28} />
        <Text style={{fontWeight: 'bold', fontSize: 16}}>Sell</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  flexRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  headerContainer: {
    gap: 12,
    paddingHorizontal: 12,
    paddingBottom: 12,
  },
  headerWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  font: {
    fontWeight: 'bold',
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});

export default HomeScreen;