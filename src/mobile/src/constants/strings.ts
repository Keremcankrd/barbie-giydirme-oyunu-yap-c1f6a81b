import { ImageSourcePropType } from 'react-native';

interface AppStrings {
  appName: string;
  login: {
    title: string;
    subtitle: string;
    emailPlaceholder: string;
    passwordPlaceholder: string;
    button: string;
    forgotPassword: string;
    noAccountPrompt: string;
  };
  register: {
    title: string;
    subtitle: string;
    usernamePlaceholder: string;
    emailPlaceholder: string;
    passwordPlaceholder: string;
    confirmPasswordPlaceholder: string;
    button: string;
    hasAccountPrompt: string;
  };
  dashboard: {
    title: string;
    welcome: (username: string) => string;
    outfitSuggestionTitle: string;
    emptyState: string;
    loading: string;
    buttonNewOutfit: string;
  };
  wardrobe: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    emptyState: string;
    buttonUploadNew: string;
    cardTitles: {
      dress: string;
      top: string;
      skirt: string;
      accessory: string;
    };
    cardSubtitles: {
      inCollections: string;
      inFavorites: string;
    };
  };
  collections: {
    title: string;
    subtitle: string;
    emptyState: string;
    buttonCreateNew: string;
    exampleTitles: string[]; // Örnek olarak bırakılabilir
  };
  outfits: {
    title: string;
    subtitle: string;
    emptyState: string;
    buttonCreateNew: string;
    cardTitleDay: string;
    cardTitleFavorite: string;
    actionDetails: string;
    actionEdit: string;
  };
  profile: {
    title: string;
    subtitle: string;
    accountInfo: string;
    usernameLabel: string;
    emailLabel: string;
    buttonEditSettings: string;
    buttonChangePassword: string;
    buttonLogout: string;
    preferences: string;
    notificationsToggle: string;
    emailUpdatesToggle: string;
  };
  validation: {
    generic: string;
    email: {
      required: string;
      invalid: string;
    };
    password: {
      required: string;
      short: string;
      mismatch: string;
    };
    username: {
      required: string;
      short: string;
    };
  };
  apiErrors: {
    generic: string;
    loginFailed: string;
    emailTaken: string;
    usernameTaken: string;
    unauthorized: string;
    notFound: string;
    serverError: string;
  };
  networkError: string;
  timeoutError: string;
  notifications: {
    pushTitleNewTips: string;
    pushTitleMissedWardrobe: string;
    pushBodyTrends: string;
    pushBodyOutfitHelp: string;
    pushBodyUpdateCollections: string;
    successAddOutfit: string;
    successSaveOutfit: string;
    successUpdateSettings: string;
    warnDeleteConfirm: string;
    warnChangesNotSaved: string;
    infoNewFeatures: string;
    infoCompleteProfile: string;
  };
  dialogs: {
    deleteTitle: string;
    deleteContent: string;
    buttonDelete: string;
    buttonCancel: string;
  };
  onboarding: {
    screen1Title: string;
    screen1Content: string;
    screen2Title: string;
    screen2Content: string;
    screen3Title: string;
    screen3Content: string;
    buttonStart: string;
    buttonNext: string;
  };
  tooltips: {
    uploadOutfit: string;
    createCollection: string;
    profilePicture: string;
  };
  permissions: {
    cameraTitle: string;
    cameraContent: string;
    buttonAllow: string;
    buttonSkip: string;
    notificationsTitle: string;
    notificationsContent: string;
    buttonEnableNotifications: string;
    buttonNotNow: string;
  };
  bottomTabLabels: {
    dashboard: string;
    wardrobe: string;
    collections: string;
    outfits: string;
    profile: string;
  };
  // Diğer sabit metinler
}

const strings: AppStrings = {
  appName: "Barbie Stili",
  login: {
    title: "Barbie Dünyasına Hoş Geldin!",
    subtitle: "En şık kombinlerini yaratmaya hazır mısın?",
    emailPlaceholder: "E-posta adresin",
    passwordPlaceholder: "Şifren",
    button: "Giriş Yap",
    forgotPassword: "Şifremi unuttum",
    noAccountPrompt: "Hesabın yok mu? Hemen Katıl!",
  },
  register: {
    title: "Yeni Bir Başlangıç!",
    subtitle: "Moda serüvenine ilk adımını at.",
    usernamePlaceholder: "Kullanıcı adın",
    emailPlaceholder: "E-posta adresin",
    passwordPlaceholder: "En az 8 karakterli şifren",
    confirmPasswordPlaceholder: "Şifreni tekrar yaz",
    button: "Hesap Oluştur",
    hasAccountPrompt: "Zaten bir hesabın var mı? Giriş Yap!",
  },
  dashboard: {
    title: "Bugün Ne Giymeli?",
    welcome: (username: string) => `Merhaba ${username}, bugün hangi stil seninki?`,
    outfitSuggestionTitle: "Günün İlham Veren Kombini",
    emptyState: "Henüz hiç kıyafetin yok mu? Gardırobunu doldurmaya başla!",
    loading: "Dolabına göz atıyoruz...",
    buttonNewOutfit: "Yeni Kıyafet Ekle",
  },
  wardrobe: {
    title: "Elbim",
    subtitle: "Tüm kıyafetlerin burada seni bekliyor.",
    searchPlaceholder: "Kıyafet ara...",
    emptyState: "Gardırobun biraz boş görünüyor. Yeni parçalar ekleyelim mi?",
    buttonUploadNew: "Yeni Kıyafet Yükle",
    cardTitles: {
      dress: "Elbise",
      top: "Üst",
      skirt: "Etek",
      accessory: "Aksesuar",
    },
    cardSubtitles: { // Bunlar aslında dinamik, text örneği
      inCollections: "Koleksiyonlarında",
      inFavorites: "Favorilerin arasında",
    },
  },
  collections: {
    title: "Koleksiyonların",
    subtitle: "Stil hikayelerin, özenle seçilmiş kombinlerin.",
    emptyState: "Henüz hiç koleksiyonun yok. Kendi moda dünyanı yarat!",
    buttonCreateNew: "Yeni Koleksiyon Oluştur",
    exampleTitles: ["Yaz Tatili Stilim", "Parti Kombinleri", "Günlük Şıklık"],
  },
  outfits: {
    title: "Kombinlerin",
    subtitle: "İlham veren tarzlar, senin imzanla.",
    emptyState: "Henüz hiç kombin oluşturmadın. Yaratıcılığını konuşturma zamanı!",
    buttonCreateNew: "Yeni Kombin Yarat",
    cardTitleDay: "Günün Kombini",
    cardTitleFavorite: "Benim Favori Kombinim",
    actionDetails: "Daha Fazla Detay",
    actionEdit: "Bu kombini düzenle",
  },
  profile: {
    title: "Profilin",
    subtitle: "Kişisel bilgilerin ve ayarların.",
    accountInfo: "Hesap Bilgileri",
    usernameLabel: "Kullanıcı Adı:",
    emailLabel: "E-posta:",
    buttonEditSettings: "Ayarları Düzenle",
    buttonChangePassword: "Şifremi Değiştir",
    buttonLogout: "Çıkış Yap",
    preferences: "Tercihler",
    notificationsToggle: "Bildirimler açık",
    emailUpdatesToggle: "E-posta güncellemeleri al",
  },
  validation: {
    generic: "Lütfen tüm alanları doğru ve eksiksiz doldur.",
    email: {
      required: "E-posta adresini girmek zorundasın.",
      invalid: "Geçerli bir e-posta adresi yazmalısın.",
    },
    password: {
      required: "Şifren boş bırakılamaz.",
      short: "Şifren en az 8 karakter olmalı.",
      mismatch: "Şifreler eşleşmiyor.",
    },
    username: {
      required: "Kullanıcı adı gerekli.",
      short: "Kullanıcı adın en az 3 karakter olmalı.",
    },
  },
  apiErrors: {
    generic: "Bir şeyler ters gitti. Lütfen daha sonra tekrar dene.",
    loginFailed: "E-posta veya şifre yanlış. Lütfen tekrar dene.",
    emailTaken: "Bu e-posta adresi zaten kullanılıyor.",
    usernameTaken: "Bu kullanıcı adı zaten alınmış.",
    unauthorized: "Bu eylemi yapmak için yetkin yok. Lütfen tekrar giriş yap.",
    notFound: "Aradığın kıyafet, kombin veya koleksiyon bulunamadı.",
    serverError: "Sunucularımızda bir sorun var. En kısa sürede çözmek için çalışıyoruz.",
  },
  networkError: "İnternet bağlantın yok gibi görünüyor. Lütfen bağlantını kontrol et.",
  timeoutError: "İsteğin zaman aşımına uğradı. Lütfen tekrar dene.",
  notifications: {
    pushTitleNewTips: "Yeni Stil İpuçları!",
    pushTitleMissedWardrobe: "Gardırobun Seni Özledi!",
    pushBodyTrends: "En son moda trendlerini kaçırma! Yeni koleksiyon şimdi yayında.",
    pushBodyOutfitHelp: "Bugün ne giyeceğine karar veremedin mi? Göz alıcı kombinler seni bekliyor!",
    pushBodyUpdateCollections: "Koleksiyonlarını güncelledin mi? Yeni parçalar eklemenin tam zamanı!",
    successAddOutfit: "Kıyafet başarıyla eklendi!",
    successSaveOutfit: "Kombinin kaydedildi!",
    successUpdateSettings: "Ayarların güncellendi!",
    warnDeleteConfirm: "Bu öğeyi silmek istediğine emin misin?",
    warnChangesNotSaved: "Değişikliklerin kaydedilmedi.",
    infoNewFeatures: "Yeni özellikler keşfet!",
    infoCompleteProfile: "Profilini tamamla ve daha fazla stil önerisi al.",
  },
  dialogs: {
    deleteTitle: "Bu Öğeyi Silmek İstiyor Musun?",
    deleteContent: "Bu işlem geri alınamaz. Silmek istediğine emin misin?",
    buttonDelete: "Evet, Sil",
    buttonCancel: "İptal",
  },
  onboarding: {
    screen1Title: "Hayalindeki Gardırop Parmaklarının Ucunda",
    screen1Content: "Binlerce kıyafeti dene, kendi koleksiyonlarını oluştur ve tarzını yansıt.",
    screen2Title: "Sınırsız Kombin Seçeneği",
    screen2Content: "Farklı parçaları birleştir, eşleştir ve yepyeni kombinler keşfet.",
    screen3Title: "Moda Dünyanı Yarat!",
    screen3Content: "Kendi stilini tanımla, ilham al ve moda ikonu ol.",
    buttonStart: "Başla!",
    buttonNext: "Sonraki Adım",
  },
  tooltips: {
    uploadOutfit: "Kendi kıyafetlerinin resimlerini yükle ve giydirme oyuna dahil et!",
    createCollection: "Favori kıyafetlerini bir araya getirerek yeni koleksiyonlar oluştur.",
    profilePicture: "Kendini yansıtan bir profil resmi seç.",
  },
  permissions: {
    cameraTitle: "Kamera Erişimi Gerekli",
    cameraContent: "Kıyafetlerini yükleyebilmek için kamerana erişim izni vermen gerekiyor.",
    buttonAllow: "İzin Ver",
    buttonSkip: "Atla",
    notificationsTitle: "Bildirimleri Aç",
    notificationsContent: "Moda dünyasından popüler trendleri ve özel kombin önerilerini kaçırmamak için bildirimleri aç.",
    buttonEnableNotifications: "Bildirimleri Aç",
    buttonNotNow: "Şimdilik Hayır",
  },
  bottomTabLabels: {
    dashboard: "Ana Sayfa",
    wardrobe: "Elbim",
    collections: "Koleksiyonlar",
    outfits: "Kombinler",
    profile: "Profil",
  }
};

export default strings;
