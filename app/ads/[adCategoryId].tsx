import { useAppSelector } from "@/hooks/hooks";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";

const AdCategory = () => {
  const router = useRouter();
  const {adCategoryId} = useLocalSearchParams();
  const {flattenedCategories} = useAppSelector(state => state.categories)
  const category = flattenedCategories[parseInt(adCategoryId as string)];

  if (!category){
    return (
      <Text>Something went wrong</Text>
    )
  }
  
  return (
    <View style={{padding: 12}}>
      <View style={{alignItems: 'center', flexDirection: 'row', gap: 12,}}>
        <Pressable onPress={() => router.back()}>
          <MaterialIcons name="arrow-back" size={27} />
        </Pressable>
        <Text style={{fontSize: 22, fontWeight: 'bold'}}>{category.name}</Text>
      </View>
      <ScrollView>
        {category?.children.map(subCategoryId => {
          const subCategory = flattenedCategories[subCategoryId];
          return (
            <Pressable onPress={() => {
              if (subCategory.children?.length > 0) {
                router.push(`/ads/${subCategory.id}`)
              } else {
                router.push({pathname: '/ads/create', params: {categoryId: subCategory.id}})
              }
            }} key={subCategory.id} style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 8}}>
              <Text style={{fontSize: 15}}>{subCategory.name}</Text>
              {subCategory.children?.length > 0 && <MaterialIcons name="chevron-right" size={24} />}
            </Pressable>
          )
        })}
      </ScrollView>
    </View>
  )
}

export default AdCategory;