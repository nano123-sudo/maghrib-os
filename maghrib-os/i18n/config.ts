import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import darija from './darija.json';
import french from './french.json';
import arabic from './arabic.json';

const resources = {
  darija: { translation: darija },
  french: { translation: french },
  arabic: { translation: arabic },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'darija', // Default language
    fallbackLng: 'darija',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
