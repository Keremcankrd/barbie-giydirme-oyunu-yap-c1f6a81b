
// Bu dosya, sadece örnek bir gösterimdir.
// Tailwind konfigürasyonunda doğrudan genişletmek daha yaygın bir yaklaşımdır.

export const colors = {
  primary: '#F87171', // Pastel Gül Kurusu
  secondary: '#FCB7D8', // Toz Pembe
  accent: '#818CF8', // Lavanta Moru
  background: '#FFF7ED', // Krem Beyazı
  surface: '#FFFFFF', // Saf Beyaz
  'text-primary': '#374151', // Koyu Gri
  'text-secondary': '#6B7280', // Orta Gri
  success: '#34D399', // Pastel Yeşil
  warning: '#FBBF24', // Pastel Turuncu
  error: '#EF4444', // Pastel Kırmızı
};

export const typography = {
  fontFamily: {
    sans: ['Poppins', 'sans-serif'],
  },
  fontSize: {
    'xs': '0.75rem',  // 12px
    'sm': '0.875rem', // 14px
    'base': '1rem',    // 16px
    'lg': '1.125rem', // 18px
    'xl': '1.25rem', // 20px
    '2xl': '1.5rem', // 24px
    '3xl': '1.875rem', // 30px
    '4xl': '2.25rem', // 36px
    '5xl': '3rem',    // 48px
  },
  fontWeight: {
    normal: '400',
    semibold: '600',
    bold: '700',
  },
};

export const borderRadius = {
  sm: '2px',
  md: '6px',
  lg: '8px',
  xl: '12px',
  full: '9999px',
};

export const boxShadow = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  pink: '0 5px 15px -5px rgba(252, 183, 216, 0.7)', // Custom pembe gölge
};

// Bu değerleri tailwind.config.ts dosyasında kullanacağız.
