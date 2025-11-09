import { getLocales } from 'expo-localization';
import { I18n } from 'i18n-js';
import * as ar from './locals/ar.json';
import * as en from './locals/en.json';

export const i18n = new I18n({
  en,
  ar,
});

i18n.locale = getLocales()[0].languageCode ?? 'en';
