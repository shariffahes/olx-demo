import AsyncStorage from '@react-native-async-storage/async-storage';
import { getLocales } from 'expo-localization';
import { I18n } from 'i18n-js';
import { I18nManager } from 'react-native';
import * as ar from './locals/ar.json';
import * as en from './locals/en.json';

export const LOCALE_STORAGE_KEY = '@app_locale';

export const i18n = new I18n({
  en,
  ar,
});

i18n.enableFallback = true;
i18n.defaultLocale = 'en';

export const initializeLocale = async () => {
  try {
    const savedLocale = await AsyncStorage.getItem(LOCALE_STORAGE_KEY);
    const l = savedLocale ?? getLocales()[0].languageCode ?? 'en'
    I18nManager.forceRTL(l === 'ar')
    I18nManager.isRTL = l === 'ar';
    i18n.locale = l;
  } catch (err) {
    i18n.locale = getLocales()[0].languageCode ?? 'en';
    console.error('Failed to init locale:', err);
  }
};

export const saveLocale = async (locale: string) => {
  try {
    await AsyncStorage.setItem(LOCALE_STORAGE_KEY, locale);
    i18n.locale = locale;
  } catch (error) {
    console.error('Failed to save locale:', error);
  }
};

initializeLocale();
