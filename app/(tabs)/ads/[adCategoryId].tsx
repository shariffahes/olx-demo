import { useAppSelector } from "@/hooks/hooks";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { I18nManager, Pressable, ScrollView, Text, View } from "react-native";

const AdCategory = () => {
  const router = useRouter();
  const {adCategoryId, parentCategoy} = useLocalSearchParams();
  const {flattenedCategories} = useAppSelector(state => state.categories)
  const category = flattenedCategories[parseInt(adCategoryId as string)];
  
  if (!category){
    return (
      <Text>Something went wrong</Text>
    )
  }
  
  return (
    <View style={{padding: 12}}>
      <ScrollView>
        {category?.children.map(subCategoryId => {
          const subCategory = flattenedCategories[subCategoryId];
          return (
            <Pressable
              onPress={() => {
                if (subCategory.children?.length > 0) {
                  //@ts-ignore
                  router.push({pathname: `/ads/${subCategory.id}`, params: {name: subCategory.name, parentCategoy}})
                } else {
                  router.push({pathname: '/ads/create', params: {categoryId: subCategory.id, parentCategoy}})
                }
              }}
              key={subCategory.id}
              style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 8}}
            >
              <Text style={{fontSize: 15}}>{subCategory.name}</Text>
              {subCategory.children?.length > 0 && <MaterialIcons name={I18nManager.isRTL ? "chevron-left" : "chevron-right"} size={24} />}
            </Pressable>
          )
        })}
      </ScrollView>
    </View>
  )
}

export default AdCategory;