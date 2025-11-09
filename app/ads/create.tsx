import { FormField } from "@/components/ui/Ads/FormField";
import { useAppSelector } from "@/hooks/hooks";
import { CategoryAPI } from "@/services/endpoints";
import { transformAndGroupFields } from "@/services/utils";
import { GroupedFields } from "@/types/category.type";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const AdCreate = () => {
  const {categoryId} = useLocalSearchParams();
  const {flattenedCategories} = useAppSelector(state => state.categories);
  const category = flattenedCategories[parseInt(categoryId as string)];
  const [currentStep, setCurrentStep] = useState(1);

  const [fields, setFields] = useState<GroupedFields>({sections: {}, totalSections: 0, sectionOrder: []});

  useEffect(() => {
    const fetchFields = async () => {
      try {
        const result = await CategoryAPI.getCategoryFields({
          categorySlugs: category.slug,
          includeChildCategories: true,
          splitByCategoryIDs: true,
          flatChoices: true,
          groupChoicesBySection: true,
          flat: true,
        });
        const val = transformAndGroupFields(result.data[category.id].flatFields)
        setFields(val);

      } catch(err) {
        console.log("FAILED TO GET FIELDS", err)
      }
    }
    
    if (category?.slug) {
      fetchFields();
    }
    
  }, [category?.slug, category?.id]);

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <View style={styles.imageUploadWrapper}>
        <View style={{height: 40, width: 70, backgroundColor: 'red'}}/>
        <TouchableOpacity style={styles.button} activeOpacity={0.8}>
          <Text style={{fontSize: 15, fontWeight: 'bold'}}>Add Images</Text>
        </TouchableOpacity>
        <Text style={styles.text}>5MB maximu fil size accepted in the following formats: .jpg, .jpeg, .png, .gif</Text>
      </View>

      {fields.sections?.[currentStep]?.map?.(f => {
        return <FormField key={f.raw.id} {...f.props} />
      })}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  screen: {
    padding: 12,
    paddingHorizontal: 16,
    gap: 20,
  },
  imageUploadWrapper: {
    borderRadius: 4,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    rowGap: 12,
    paddingVertical: 18,
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 4,
    borderWidth: 1,
  },
  text: {
    textAlign: 'center',
    fontSize: 15,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
  }
})
export default AdCreate;