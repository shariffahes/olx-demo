import { Theme } from "@/constants/theme";
import { useThemedStyles } from "@/contexts";
import { i18n, LOCALE_STORAGE_KEY } from "@/i18n/i18n";
import { MaterialIcons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Updates from 'expo-updates';
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

const SettingScreen = () => {
  const styles = useThemedStyles(createStyles);
  
  const onLocalChange = async () => {
    const lang = i18n.locale === 'en' ? 'ar' : 'en';
    AsyncStorage.setItem(LOCALE_STORAGE_KEY, lang)
    await Updates.reloadAsync()
  }
  
  return (
    <ScrollView style={styles.screen}>
      <Pressable onPress={onLocalChange} style={styles.wrapper}>
        <MaterialIcons name="language" size={32}/>
        <View>
          <Text style={styles.text}>
            {i18n.locale === 'en' ? 'العربية' : 'English'}
          </Text>
          <Text style={{fontSize: 14}}>{i18n.t('change_lang')}</Text>
        </View>
      </Pressable>
    </ScrollView>
  )
}

const createStyles = ({spacing, colors, typography}: Theme) => (
  StyleSheet.create({
    screen: {
      marginVertical: spacing.md1
    },
    wrapper: {
      columnGap: spacing.md1,
      flexDirection: 'row',
      alignItems: 'center',
      padding: spacing.md1,
      backgroundColor: colors.surface.secondary,
    },
    text: {
      fontSize: typography.sizes.lg,
      fontWeight: typography.weights.semibold
    }
  })
)
export default SettingScreen;