import en from './en';
import ar from './ar';

export const translations = { en, ar };

export const getT = (lang) => {
  const t = translations[lang] || translations.en;
  return (path) => {
    const keys = path.split('.');
    let val = t;
    for (const k of keys) {
      val = val?.[k];
      if (val === undefined) return path;
    }
    return val;
  };
};
