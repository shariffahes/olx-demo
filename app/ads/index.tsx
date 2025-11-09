import { Pressable, SectionList, StyleSheet, Text, View } from 'react-native';

import { CategoryItem } from '@/components/ui/CategoryItem';
import { useAppSelector } from '@/hooks/hooks';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';

export default function ModalScreen() {
  const {categories} = useAppSelector(state => state.categories);
  const router = useRouter();

  return (
    <SectionList
      sections={[{title: 'Popular', data: categories.slice(0, 6)}, {title: 'Others', data: categories}]}
      renderSectionHeader={({section}) => {
        return (<View style={{backgroundColor: 'white', width: '100%', paddingVertical: 12}}>
          <Text style={{fontSize: 16, fontWeight: 'bold'}}>{section.title}</Text>
        </View>)
      }}
      ListHeaderComponent={() => {
        return (
          <View style={{flexDirection: 'row', gap: 8, alignItems: 'center'}}>
            <Pressable onPress={() => router.back()}>
              <MaterialIcons name='close' size={30} />
            </Pressable>
            <Text style={{fontSize: 20, fontWeight: 'bold'}}>What are you offering?</Text>
          </View>
        )
      }}
      stickySectionHeadersEnabled
      renderItem={({item}) => <CategoryItem onPress={() => router.push({pathname: `/ads/${item.id}`, params: {category: JSON.stringify(item)}})} horizontal item={item} />}
      contentContainerStyle={{paddingHorizontal: 12}}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  link: {
    marginTop: 15,
    paddingVertical: 15,
  },
});
