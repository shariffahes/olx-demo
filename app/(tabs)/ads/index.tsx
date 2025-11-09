import { SectionList, Text, View } from 'react-native';

import { CategoryItem } from '@/components/ui/CategoryItem';
import { useAppSelector } from '@/hooks/hooks';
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
      stickySectionHeadersEnabled
      //@ts-ignore
      renderItem={({item}) => <CategoryItem onPress={() => router.push({pathname: `/ads/${item.id}`, params: {adCategoryId: item.id, name: item.name}})} horizontal item={item} />}
      contentContainerStyle={{paddingHorizontal: 12}}
    />
  );
}
