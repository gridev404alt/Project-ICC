import { useLaravelReactI18n } from "laravel-react-i18n";
import idLocale from "./locales/id.json";
import enLocale from "./locales/en.json";

export const SUPPORTED_LANGUAGES = ["id", "en"];
export const DEFAULT_LOCALE = "id";
export const STORAGE_KEY = "lang_storage";

export const LANGUAGE_LABELS = {
  id: "Indonesia",
  en: "English",
};

const localeDictionaries = {
  id: idLocale,
  en: enLocale,
};

function getNestedValue(obj, path) {
  if (!obj || !path) return undefined;
  return path
    .split(".")
    .reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
}

function interpolate(text, replacements = {}) {
  if (typeof text !== "string") return text;
  let res = text;
  for (const [key, value] of Object.entries(replacements)) {
    res = res.replace(new RegExp(`:${key}`, "g"), String(value));
  }
  return res;
}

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
 * Custom hook yang mendukung namespace (contoh: useTranslation("Layout"))
 * @param {string} [namespace=""] - Namespace opsional (misal: "Layout", "Home", "About")
 */
export function useLanguage(namespace = "") {
  const { t: baseT, currentLocale, setLocale } = useLaravelReactI18n();
  const activeLocale = currentLocale() || DEFAULT_LOCALE;

  const t = (key, replacements = {}) => {
    /**
     * Jika namespace diberikan dan key belum diawali namespace, gabungkan namespace.key
     * Cek pada kamus locale aktif berdasarkan fullKey
     * Jika pakai namespace tapi belum ketemu, coba cari key langsung
     */
    const fullKey =
      namespace && !key.startsWith(`${namespace}.`) ? `${namespace}.${key}` : key;

    let translated = getNestedValue(localeDictionaries[activeLocale], fullKey);

    if (translated === undefined && namespace) {
      translated = getNestedValue(localeDictionaries[activeLocale], key);
    }

    // Jika bahasa tidak tersedia, fallback ke bahasa default
    if (translated === undefined && activeLocale !== DEFAULT_LOCALE) {
      translated =
        getNestedValue(localeDictionaries[DEFAULT_LOCALE], fullKey) ??
        (namespace ? getNestedValue(localeDictionaries[DEFAULT_LOCALE], key) : undefined);
    }

    // Jika tetap tidak ada, pakai baseT default laravel-react-i18n
    if (translated === undefined) {
      return baseT(fullKey, replacements);
    }

    return interpolate(translated, replacements);
  };

  // Fungsi changeLanguage ke bahasa yang dipilih
  const changeLanguage = (lang) => {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, lang);
    }
    setLocale(lang);
  };

  const i18n = {
    language: activeLocale,
    changeLanguage,
  };

  return {
    t,
    i18n,
    currentLocale: activeLocale,
    changeLanguage,
  };
}

export const useTranslation = useLanguage;