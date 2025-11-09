import { FormField } from "@/components/ui/Ads/FormField";
import { CircularStepIndicator } from "@/components/ui/core/CircularStepIndicator";
import { CustomHeader } from "@/components/ui/core/CustomHeader";
import { Theme } from "@/constants/theme";
import { useTheme, useThemedStyles } from "@/contexts";
import { useAppSelector } from "@/hooks/hooks";
import { i18n } from "@/i18n/i18n";
import { CategoryAPI } from "@/services/endpoints";
import { transformAndGroupFields } from "@/services/utils";
import { validateField } from "@/services/utils/validation";
import { GroupedFields } from "@/types/category.type";
import { ValidationRules } from "@/types/validation.type";
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useLocalSearchParams, useNavigation, useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { ActionSheetIOS, ActivityIndicator, Alert, Image, Platform, Pressable, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const AdCreate = () => {
  const {categoryId, parentCategoy} = useLocalSearchParams();
  const {flattenedCategories} = useAppSelector(state => state.categories);
  const category = flattenedCategories[parseInt(categoryId as string)];
  const [currentStep, setCurrentStep] = useState(1);
  const styles = useThemedStyles(createStyles);
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);
  const {colors} = useTheme();

  //@ts-ignore
  const scrollRef = useRef<ScrollView>();
  const router = useRouter();

  const [fields, setFields] = useState<GroupedFields>({sections: {}, totalSections: 0, sectionOrder: []});
  const [formValues, setFormValues] = useState<Record<string, any>>({});
  const [fieldsError, setFieldsError] = useState<Record<string, any>>({});
  const [images, setImages] = useState<string[]>([]);
  
  const handleFieldChange = (fieldId: string, value: any) => {
    const field = fields.sections[currentStep].find(f => f.raw.id === fieldId);
    const rawData = field?.raw;
    
    const rules: ValidationRules = {
      isMandatory: rawData?.isMandatory,
      maxLength: rawData?.maxLength,
      minLength: rawData?.minLength,
      maxValue: rawData?.maxValue,
      minValue: rawData?.minValue
    };

    setFormValues(prev => ({
      ...prev,
      [fieldId]: value
    }));

    const fieldType = field?.props.type;
    if (fieldType) {
      const validationResult = validateField(value, rules, fieldType);

      setFieldsError(prev => ({
        ...prev,
        [fieldId]: validationResult.isValid ? undefined : validationResult.error
      }));
    }
  };

  const validateAllFields = (): boolean => {
    const errors: Record<string, string | undefined> = {};
    let isValid = true;

    const currentSection = fields.sections[currentStep];
    if (currentSection) {
      currentSection.forEach(field => {
        const rawData = field.raw;
        const rules: ValidationRules = {
          isMandatory: rawData.isMandatory,
          maxLength: rawData.maxLength,
          minLength: rawData.minLength,
          maxValue: rawData.maxValue,
          minValue: rawData.minValue
        };

        const fieldValue = formValues[rawData.id];
        const validationResult = validateField(fieldValue, rules, field.props.type);

        if (!validationResult.isValid) {
          errors[rawData.id] = validationResult.error;
          isValid = false;
        }
      });
    }

    setFieldsError(errors);
    return isValid;
  };

  const requestPermissions = async (type: 'camera' | 'gallery') => {
    if (type === 'camera') {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      return status === 'granted';
    } else {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      return status === 'granted';
    }
  };

  const pickImageFromGallery = async () => {
    const hasPermission = await requestPermissions('gallery');
    if (!hasPermission) {
      Alert.alert('Permission required', 'Please allow access to your photo library');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsMultipleSelection: true,
      quality: 0.8,
      selectionLimit: 10,
    });

    if (!result.canceled && result.assets) {
      const newImages = result.assets.map(asset => asset.uri);
      setImages(prev => [...prev, ...newImages].slice(0));
    }
  };

  const takePhoto = async () => {
    const hasPermission = await requestPermissions('camera');
    if (!hasPermission) {
      Alert.alert('Permission required', 'Please allow access to your camera');
      return;
    }

    const result = await ImagePicker.launchCameraAsync();

    if (!result.canceled && result.assets) {
      setImages(prev => [...prev, result.assets[0].uri]);
    }
  };

  const showImagePickerOptions = () => {
    if (Platform.OS === 'ios') {
      ActionSheetIOS.showActionSheetWithOptions(
        {
          options: [i18n.t('cancel'), i18n.t('take_photo'), i18n.t('choose_from_gallery')],
          cancelButtonIndex: 0,
          title: i18n.t('choose_option'),
        },
        (buttonIndex: number) => {
          if (buttonIndex === 1) {
            takePhoto();
          } else if (buttonIndex === 2) {
            pickImageFromGallery();
          }
        }
      );
    } else {
      Alert.alert(
        i18n.t('choose_option'),
        'select which option you want to proceed with',
        [
          {
            text: i18n.t('take_photo'),
            onPress: takePhoto,
          },
          {
            text: i18n.t('choose_from_gallery'),
            onPress: pickImageFromGallery,
          },
          {
            text: i18n.t('cancel'),
            style: 'cancel',
          },
        ],
        { cancelable: true }
      );
    }
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  useEffect(() => {
    const fetchFields = async () => {
      try {
        setLoading(true)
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
      setLoading(false)
    }

    if (category?.slug) {
      fetchFields();
    }

  }, [category?.slug, category?.id]);

  useEffect(() => {
    navigation.setOptions({
      header: () => <CustomHeader isSheet={false} goBack={navigation.goBack} title={i18n.t('ad_details')} RightHeader={<CircularStepIndicator activeColor={colors.primary} totalSteps={fields.totalSections} currentStep={currentStep}/>}/>,
    })
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentStep, fields.totalSections, navigation]);

  if (loading) {
    return <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}><ActivityIndicator/></View>
  }

  return (
    <ScrollView ref={scrollRef} contentContainerStyle={styles.screen}>
      {currentStep === 1 &&
      <>
      <View style={{gap: 12}}>
        <Text style={styles.label}>{i18n.t('category')}</Text>
        <View style={{flexDirection: 'row', alignItems: 'center', columnGap: 12}}>
          <Image source={{uri: ""}} style={styles.circle}/>
          <View>
            {parentCategoy && <Text style={{fontWeight: 'bold'}}>{parentCategoy}</Text>}
            <Text>{category.name}</Text>
          </View>
        </View>
      </View>

      
      <View style={styles.imageUploadWrapper}>
        {images.length > 0 && (
          <View style={styles.imagesContainer}>
            <Pressable onPress={showImagePickerOptions} style={{borderWidth: 1, borderRadius: 4, borderColor: 'black', aspectRatio: 1, alignItems: 'center', justifyContent: 'center'}}>
              <MaterialIcons name="add" size={24} />
            </Pressable>
            {images.map((imageUri, index) => (
              <View key={index}>
                <Image source={{ uri: imageUri }} style={styles.image} />
                <TouchableOpacity
                  style={styles.removeButton}
                  onPress={() => removeImage(index)}
                  activeOpacity={0.7}
                >
                  <Ionicons name="close-circle" size={24} color="red" />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}
       {images.length === 0 &&
        <TouchableOpacity
            style={styles.button}
            activeOpacity={0.8}
            onPress={showImagePickerOptions}
          >
            <Text style={styles.btnText}>{i18n.t('add_images')}</Text>
          </TouchableOpacity>}
        <Text style={styles.text}>{i18n.t('max_upload_size')}</Text>
      </View>
      </>}

      {fields.sections?.[currentStep]?.map?.(f => {
        return (
          <FormField
            key={f.raw.id}
            {...f.props}
            isRequired={f.raw.isMandatory}
            value={formValues[f.raw.id]}
            onChangeValue={(value) => handleFieldChange(f.raw.id, value)}
            error={fieldsError[f.raw.id]}
          />
        );
      })}

      <View style={styles.footer}>
        {currentStep > 1 && fields.totalSections > 1 &&
          <Pressable
            onPress={() => {
              scrollRef.current.scrollTo(0)
              setCurrentStep(prev => prev - 1)
            }}
            style={styles.button}
          >
              <Text style={styles.solidText}>{i18n.t('previous')}</Text>
          </Pressable>}
        <Pressable
          onPress={() =>{
            const isValid = validateAllFields()
      
            if (isValid) {
              if (currentStep < fields.totalSections) {
                scrollRef.current.scrollTo(0)
                setCurrentStep(prev => prev + 1);
              } else {
                router.dismissAll()
              }
            }

          }}
          style={styles.solidButton}
        >
          <Text style={styles.solidText}>{currentStep < fields.totalSections ? i18n.t('next') : i18n.t('post_now')}</Text>
        </Pressable>
       

      </View>
    </ScrollView>
  )
}

const createStyles = ({spacing, borderRadius, typography, colors}: Theme) => (StyleSheet.create({
  screen: {
    padding: spacing.md1,
    paddingHorizontal: spacing.md,
    gap: spacing.lg,
  },
  imageUploadWrapper: {
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.md1,
    rowGap: spacing.md1,
    paddingVertical: spacing.lg,
  },
  button: {
    paddingVertical: spacing.md1,
    paddingHorizontal: spacing.md1,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
  },
  text: {
    textAlign: 'center',
    fontSize: typography.sizes.md,
  },
  btnText: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.bold
  },
  imagesContainer: {
    width: '100%',
    maxHeight: 120,
    flexDirection: 'row',
    gap: 12,
    flexWrap: 'wrap'
  },
  image: {
    width: 65,
    height: 65,
    borderRadius: borderRadius.sm,
  },
  removeButton: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: 'white',
    borderRadius: 12,
  },
  imageCount: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium,
  },
  label: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
  },
  circle: {
    height: 60,
    width: 60,
    borderRadius: 30,
    backgroundColor: colors.secondary,
  },
  solidButton: {
    backgroundColor: colors.secondary,
    paddingVertical: spacing.md1,
    paddingHorizontal: spacing.md1,
    borderRadius: borderRadius.sm,
  },
  solidText: {
    color: colors.text.primary,
    fontWeight: typography.weights.bold,
  },
  footer: {
    flexDirection: 'row', 
    alignItems: 'center',
    alignSelf: 'flex-end',
    columnGap: 12,
  }
})
)
export default AdCreate;