import { useLaravelReactI18n } from "laravel-react-i18n";

export const SUPPORTED_LANGUAGES = ["id", "en"];
export const DEFAULT_LOCALE = "id";
export const STORAGE_KEY = "lang_storage";

export const LANGUAGE_LABELS = {
  id: "Indonesia",
  en: "English",
};

/**
 * Deteksi bahasa yang tersimpan di localStorage saat website pertama kali dimuat
 */
export function getSavedLocale() {
  if (typeof window !== "undefined") {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && SUPPORTED_LANGUAGES.includes(saved)) {
      return saved;
    }
  }
  return DEFAULT_LOCALE;
}

/**
 * Custom hook seragam dengan Ukm-Lises
 */
export function useLanguage() {
  const { t, currentLocale, setLocale } = useLaravelReactI18n();

  // Fungsi changeLanguage persis seperti di Ukm-Lises
  const changeLanguage = (lang) => {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, lang);
    }
    setLocale(lang);
  };

  return {
    t,
    currentLocale: currentLocale(),
    changeLanguage,
  };
}