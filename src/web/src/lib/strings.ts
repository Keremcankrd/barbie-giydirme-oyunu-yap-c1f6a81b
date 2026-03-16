// B003 FIX: Hardcoded stringler yerine i18n altyapısına hazır dictionary yapısı

export const dictionaries = {
  tr: {
    common: {
      save: "Kaydet",
      cancel: "İptal",
      loading: "Yükleniyor...",
      error: "Bir hata oluştu.",
    },
    auth: {
      login: "Giriş Yap",
      logout: "Çıkış Yap",
    }
  },
  en: {
    common: {
      save: "Save",
      cancel: "Cancel",
      loading: "Loading...",
      error: "An error occurred.",
    },
    auth: {
      login: "Login",
      logout: "Logout",
    }
  }
} as const;

export type Locale = keyof typeof dictionaries;

// İleride next-intl veya react-i18next'e geçerken sadece bu fonksiyonu değiştireceğiz
export const getTranslations = (locale: Locale = 'tr') => {
  return dictionaries[locale];
}
