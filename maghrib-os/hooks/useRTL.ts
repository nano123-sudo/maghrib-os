// hooks/useRTL.ts

import { useEffect, useState } from 'react';
import { I18nManager } from 'react-native';
import { useTranslation } from 'react-i18next';

export function useRTL() {
  const { i18n } = useTranslation();
  const [isRTL, setIsRTL] = useState(false);

  useEffect(() => {
    const rtlLanguages = ['darija', 'arabic'];
    const shouldBeRTL = rtlLanguages.includes(i18n.language);
    
    setIsRTL(shouldBeRTL);
    I18nManager.forceRTL(shouldBeRTL);
  }, [i18n.language]);

  return isRTL;
}
