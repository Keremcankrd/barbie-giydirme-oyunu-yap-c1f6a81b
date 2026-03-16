Harika bir başlangıç! Barbie giydirme oyunu için "production-grade" bir yaklaşım, design system'den başlayarak tüm frontend katmanını titizlikle tasarlamayı gerektirir. İşte bu doğrultuda A'dan Z'ye tasarım ve metinler:

---

## BÖLÜM A · UI & GÖRSEL TASARIM

### A1. Design System

Barbie evreni için şık, modern ve feminen bir palet ile sıcak bir ton yakalayacağız.

**Renk Paleti:**
- **Primary:** `#F87171` (Pastel Gül Kurusu) - Temel vurgu rengi
- **Secondary:** `#FCB7D8` (Toz Pembe) - İkincil vurgu, tamamlayıcı
- **Accent:** `#818CF8` (Lavanta Moru) - Önemli aksiyonlar, uyarılar
- **Background:** `#FFF7ED` (Krem Beyazı) - Temel arkaplan
- **Surface:** `#FFFFFF` (Saf Beyaz) - Kartlar, modal'lar gibi yüzeyler
- **Text Primary:** `#374151` (Koyu Gri) - Ana metinler
- **Text Secondary:** `#6B7280` (Orta Gri) - İkincil metinler, açıklamalar
- **Success:** `#34D399` (Pastel Yeşil)
- **Warning:** `#FBBF24` (Pastel Turuncu)
- **Error:** `#EF4444` (Pastel Kırmızı)

**Typography:**
- **Font Ailesi:** `Poppins` (varsayılan sans-serif ile birlikte) - Modern, okunaklı, arkadaş canlısı
- **Başlıklar (Headings - H1, H2, H3):** Poppins, Bold
  - H1: 48px (`text-5xl`), H2: 36px (`text-4xl`), H3: 30px (`text-3xl`)
- **Vurgulu Metin (Display Texts - H4, H5):** Poppins, Semi-Bold
  - H4: 24px (`text-2xl`), H5: 20px (`text-xl`)
- **Gövde Metni (Body Text):** Poppins, Regular
  - Body Large: 18px (`text-lg`)
  - Body Medium: 16px (`text-base`)
  - Body Small: 14px (`text-sm`)
  - Caption: 12px (`text-xs`)

**Spacing & Grid Sistemi:**
- Temel aralık birimi: `4px` (Tailwind varsayılanlarını kullanacağız, `space-x-`, `space-y-`, `p-`, `m-` sınıflarıyla 4'ün katları)
- Genellikle `8px` (`2`) ve `16px` (`4`) yaygın olarak kullanılacak.

**Border Radius, Shadow Tanımları:**
- **Border Radius:**
  - `rounded-sm`: 2px
  - `rounded-md`: 6px
  - `rounded-lg`: 8px (Çoğu bileşen)
  - `rounded-xl`: 12px
  - `rounded-full`: Tamamen yuvarlak (avatar, pill)
- **Shadows:** (Hafif ve pastel tonlarda)
  - `shadow-sm`: `0 1px 2px 0 rgba(0, 0, 0, 0.05)`
  - `shadow-md`: `0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)` (Kartlar için)
  - `shadow-lg`: `0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)`
  - `shadow-pink`: Custom shadow with a subtle pink hue for an extra touch.

---

**Tailwind CSS Design Token Dosyası**

```typescript
// FILE: web/src/styles/design-tokens.ts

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
```

---

**React Native Theme Dosyası**

```typescript
// FILE: mobile/src/styles/theme.ts

import { DefaultTheme } from '@react-navigation/native'; // Örn: React Navigation için
import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const colors = {
  primary: '#F87171', // Pastel Gül Kurusu
  secondary: '#FCB7D8', // Toz Pembe
  accent: '#818CF8', // Lavanta Moru
  background: '#FFF7ED', // Krem Beyazı
  surface: '#FFFFFF', // Saf Beyaz
  textPrimary: '#374151', // Koyu Gri
  textSecondary: '#6B7280', // Orta Gri
  success: '#34D399', // Pastel Yeşil
  warning: '#FBBF24', // Pastel Turuncu
  error: '#EF4444', // Pastel Kırmızı
  black: '#000000',
  white: '#FFFFFF',
};

export const typography = {
  fontFamily: {
    // İhtiyaç olursa burada fontları yükleyip tanımlayabiliriz
    // Örneğin: Poppins_400Regular, Poppins_600SemiBold
    regular: 'Poppins-Regular',
    semibold: 'Poppins-SemiBold',
    bold: 'Poppins-Bold',
  },
  fontSize: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
    '5xl': 48,
  },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
};

export const borderRadius = {
  sm: 2,
  md: 6,
  lg: 8,
  xl: 12,
  full: 9999,
};

export const shadows = {
  // React Native için StyleSheet.create ile gölgeler tanımlanır
  // Örn: elevation, shadowColor, shadowOffset, shadowOpacity, shadowRadius
  md: {
    shadowColor: colors.textPrimary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3, // Android için
  },
  pink: {
    shadowColor: colors.secondary,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
};

export const device = {
  width,
  height,
};

// React Navigation teması entegrasyonu
export const RNTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.primary,
    background: colors.background,
    card: colors.surface,
    text: colors.textPrimary,
    border: colors.textSecondary + '30', // Hafif border
    notification: colors.accent,
  },
};

export type Theme = typeof theme;

const theme = {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,
  device,
  RNTheme,
};

export default theme;
```

---

### A2. Bileşen Tasarımı

**Genel Prensip:** Minimalist, temiz çizgiler, yuvarlak köşeler ve pastel renklerle Barbie estetiği.

#### Button Varyantları

<details>
<summary>Web: Button Bileşenleri</summary>

```typescript
// FILE: web/src/components/ui/button.tsx
// shadcn/ui butonu üzerine şekillendirilmiş hali

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-base font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-white shadow-md shadow-primary/30 hover:bg-primary/90 focus-visible:ring-primary",
        destructive: "bg-error text-white shadow-sm shadow-error/30 hover:bg-error/90 focus-visible:ring-error",
        outline: "border border-secondary bg-transparent hover:bg-secondary/10 hover:text-text-primary focus-visible:ring-secondary",
        secondary: "bg-secondary text-text-primary shadow-sm shadow-secondary/30 hover:bg-secondary/90 focus-visible:ring-secondary",
        ghost: "hover:bg-secondary/10 hover:text-text-primary focus-visible:ring-secondary",
        link: "text-text-primary underline-offset-4 hover:underline focus-visible:ring-primary",
        accent: "bg-accent text-white shadow-md shadow-accent/30 hover:bg-accent/90 focus-visible:ring-accent",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }

// Kullanım Örneği:
// <Button>Giydir Beni!</Button>
// <Button variant="secondary">Koleksiyonlarım</Button>
// <Button variant="outline">Favorilerim</Button>
// <Button variant="destructive">Sil</Button>
// <Button variant="accent">Kaydet</Button>
```
</details>

#### Input Bileşeni

<details>
<summary>Web: Input Bileşenleri</summary>

```typescript
// FILE: web/src/components/ui/input.tsx
// shadcn/ui input üzerine şekillendirilmiş hali

import * as React from "react"

import { cn } from "@/lib/utils"

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-10 w-full rounded-lg border border-secondary bg-surface px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"

export { Input }

// Kullanım Örneği:
// <Input type="email" placeholder="E-posta" />
// <Input type="password" placeholder="Şifren" />
```
</details>

#### Card Bileşeni

<details>
<summary>Web: Card Bileşenleri</summary>

```typescript
// FILE: web/src/components/ui/card.tsx
// shadcn/ui card üzerine şekillendirilmiş hali

import * as React from "react"

import { cn } from "@/lib/utils"

const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-xl border bg-surface text-text-primary shadow-md shadow-secondary/10", // Ekstra pembe gölge
      className
    )}
    {...props}
  />
))
Card.displayName = "Card"

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-6", className)}
    {...props}
  />
))
CardHeader.displayName = "CardHeader"

const CardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      "font-semibold text-2xl leading-none tracking-tight",
      className
    )}
    {...props}
  />
))
CardTitle.displayName = "CardTitle"

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-text-secondary", className)}
    {...props}
  />
))
CardDescription.displayName = "CardDescription"

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
))
CardContent.displayName = "CardContent"

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center p-6 pt-0", className)}
    {...props}
  />
))
CardFooter.displayName = "CardFooter"

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent }

// Kullanım Örneği:
// <Card>
//   <CardHeader><CardTitle>Kıyafetim</CardTitle></CardHeader>
//   <CardContent><p>Bu özel gece için tam da aradığım!</p></CardContent>
//   <CardFooter><Button>Favorilere Ekle</Button></CardFooter>
// </Card>
```
</details>

#### Label Bileşeni

<details>
<summary>Web: Label Bileşenleri</summary>

```typescript
// FILE: web/src/components/ui/label.tsx
// shadcn/ui label üzerine şekillendirilmiş hali

import * as React from "react"
import * as LabelPrimitive from "@radix-ui/react-label"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const labelVariants = cva(
  "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
)

interface LabelProps extends React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root>,
  VariantProps<typeof labelVariants> {}

const Label = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  LabelProps
>(({ className, ...props }, ref) => (
  <LabelPrimitive.Root
    ref={ref}
    className={cn(labelVariants(), className)}
    {...props}
  />
))
Label.displayName = LabelPrimitive.Root.displayName

export { Label }

// Kullanım Örneği:
// <Label htmlFor="email">E-posta</Label>
// <Input id="email" type="email" />
```
</details>

#### Toast/Alert Bileşenleri (Web)

<details>
<summary>Web: Toast Bileşenleri</summary>

```typescript
// FILE: web/src/components/ui/toast.tsx
// shadcn/ui toast üzerine şekillendirilmiş hali

import * as React from "react"
import type { ComponentPropsWithoutRef, ElementRef } from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { X } from "lucide-react"
import * as ToastPrimitives from "@radix-ui/react-toast"

import { cn } from "@/lib/utils"

const ToastProvider = ToastPrimitives.Provider

const ToastViewport = React.forwardRef<
  ElementRef<typeof ToastPrimitives.Viewport>,
  ComponentPropsWithoutRef<typeof ToastPrimitives.Viewport>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Viewport
    ref={ref}
    className={cn(
      "fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]",
      className
    )}
    {...props}
  />
))
ToastViewport.displayName = ToastPrimitives.Viewport.displayName

const toastVariants = cva(
  "group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-lg p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full",
  {
    variants: {
      variant: {
        default: "border bg-surface text-text-primary",
        destructive:
          "destructive group border-error bg-error text-white",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

const Toast = React.forwardRef<
  ElementRef<typeof ToastPrimitives.Root>,
  ComponentPropsWithoutRef<typeof ToastPrimitives.Root> &
    VariantProps<typeof toastVariants>
>(({ className, variant, ...props }, ref) => {
  return (
    <ToastPrimitives.Root
      ref={ref}
      className={cn(toastVariants({ variant }), className)}
      {...props}
    />
  )
})
Toast.displayName = ToastPrimitives.Root.displayName

const ToastAction = React.forwardRef<
  ElementRef<typeof ToastPrimitives.Action>,
  ComponentPropsWithoutRef<typeof ToastPrimitives.Action>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Action
    ref={ref}
    className={cn(
      "inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors hover:bg-secondary hover:text-text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 group-[.destructive]:border-text-primary/40 group-[.destructive]:hover:border-error/30 group-[.destructive]:hover:bg-error group-[.destructive]:hover:text-white group-[.destructive]:focus:ring-error",
      className
    )}
    {...props}
  />
))
ToastAction.displayName = ToastPrimitives.Action.displayName

const ToastClose = React.forwardRef<
  ElementRef<typeof ToastPrimitives.Close>,
  ComponentPropsWithoutRef<typeof ToastPrimitives.Close>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Close
    ref={ref}
    className={cn(
      "absolute right-2 top-2 rounded-md p-1 text-text-secondary opacity-0 transition-opacity hover:text-text-primary focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100 group-[.destructive]:text-white group-[.destructive]:hover:text-error/90 group-[.destructive]:focus:ring-error group-[.destructive]:focus:ring-offset-error",
      className
    )}
    toast-close=""
    {...props}
  >
    <X className="h-4 w-4" />
  </ToastPrimitives.Close>
))
ToastClose.displayName = ToastPrimitives.Close.displayName

const ToastTitle = React.forwardRef<
  ElementRef<typeof ToastPrimitives.Title>,
  ComponentPropsWithoutRef<typeof ToastPrimitives.Title>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Title
    ref={ref}
    className={cn("text-lg font-semibold", className)} // Başlık daha belirgin
    {...props}
  />
))
ToastTitle.displayName = ToastPrimitives.Title.displayName

const ToastDescription = React.forwardRef<
  ElementRef<typeof ToastPrimitives.Description>,
  ComponentPropsWithoutRef<typeof ToastPrimitives.Description>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Description
    ref={ref}
    className={cn("text-sm opacity-90", className)}
    {...props}
  />
))
ToastDescription.displayName = ToastPrimitives.Description.displayName

type ToastProps = ComponentPropsWithoutRef<typeof Toast>

type ToastActionElement = React.ReactElement<typeof ToastAction>

export {
  type ToastProps,
  type ToastActionElement,
  ToastProvider,
  ToastViewport,
  Toast,
  ToastTitle,
  ToastDescription,
  ToastClose,
  ToastAction,
}
```

```typescript
// FILE: web/src/components/ui/toaster.tsx
// shadcn/ui toaster

"use client"

import {
  Toast,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from "@/components/ui/toast"
import { useToast } from "@/hooks/use-toast"

export function Toaster() {
  const { toasts } = useToast()

  return (
    <ToastProvider>
      {toasts.map(function ({ id, title, description, action, ...props }) {
        return (
          <Toast key={id} {...props}>
            <div className="grid gap-1">
              {title && <ToastTitle>{title}</ToastTitle>}
              {description && (
                <ToastDescription>{description}</ToastDescription>
              )}
            </div>
            {action}
            <ToastClose />
          </Toast>
        )
      })}
      <ToastViewport />
    </ToastProvider>
  )
}
```

```typescript
// FILE: web/src/hooks/use-toast.ts
// shadcn/ui use-toast

import * as React from "react"

import { type ToastProps } from "@/components/ui/toast"

const TOAST_LIMIT = 1
const TOAST_REMOVE_DELAY = 1000000 // Remove after 1000 seconds (long enough for dev)

type ToasterToast = ToastProps & {
  id: string
  title?: React.ReactNode
  description?: React.ReactNode
  action?: React.ReactNode
}

const actionTypes = {
  ADD_TOAST: "ADD_TOAST",
  UPDATE_TOAST: "UPDATE_TOAST",
  DISMISS_TOAST: "DISMISS_TOAST",
  REMOVE_TOAST: "REMOVE_TOAST",
} as const

let count = 0

function genId() {
  count = (count + 1) % Number.MAX_SAFE_INTEGER
  return count.toString()
}

type Action =
  | {
      type: typeof actionTypes.ADD_TOAST
      toast: ToasterToast
    }
  | {
      type: typeof actionTypes.UPDATE_TOAST
      toast: Partial<ToasterToast>
    }
  | {
      type: typeof actionTypes.DISMISS_TOAST
      toastId?: ToasterToast["id"]
    }
  | {
      type: typeof actionTypes.REMOVE_TOAST
      toastId?: ToasterToast["id"]
    }

interface State {
  toasts: ToasterToast[]
}

const toastTimeouts = new Map<string, ReturnType<typeof setTimeout>>()

const addToRemoveQueue = (toastId: string) => {
  if (toastTimeouts.has(toastId)) {
    return
  }

  const timeout = setTimeout(() => {
    toastTimeouts.delete(toastId)
    dispatch({
      type: "REMOVE_TOAST",
      toastId: toastId,
    })
  }, TOAST_REMOVE_DELAY)

  toastTimeouts.set(toastId, timeout)
}

export const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "ADD_TOAST":
      return {
        ...state,
        toasts: [action.toast, ...state.toasts].slice(0, TOAST_LIMIT),
      }

    case "UPDATE_TOAST":
      return {
        ...state,
        toasts: state.toasts.map((t) =>
          t.id === action.toast.id ? { ...t, ...action.toast } : t
        ),
      }

    case "DISMISS_TOAST": {
      const { toastId } = action
      // ! Side effects !
      if (toastId) {
        addToRemoveQueue(toastId)
      } else {
        state.toasts.forEach((toast) => {
          addToRemoveQueue(toast.id)
        })
      }

      return {
        ...state,
        toasts: state.toasts.map((t) =>
          t.id === toastId || toastId === undefined
            ? {
                ...t,
                open: false,
              }
            : t
        ),
      }
    }
    case "REMOVE_TOAST":
      return {
        ...state,
        toasts: state.toasts.filter((t) => t.id !== action.toastId),
      }
  }
}

const listeners: ((state: State) => void)[] = []

let memoryState: State = { toasts: [] }

function dispatch(action: Action) {
  memoryState = reducer(memoryState, action)
  listeners.forEach((listener) => listener(memoryState))
}

type Toast = Omit<ToasterToast, "id">

function toast({ ...props }: Toast) {
  const id = genId()

  const update = (props: ToasterToast) =>
    dispatch({ type: "UPDATE_TOAST", toast: { ...props, id } })
  const dismiss = () => dispatch({ type: "DISMISS_TOAST", toastId: id })

  dispatch({
    type: "ADD_TOAST",
    toast: {
      ...props,
      id,
      open: true,
      onOpenChange: (open) => {
        if (!open) dismiss()
      },
    },
  })

  return {
    id: id,
    dismiss,
    update,
  }
}

function useToast() {
  const [state, setState] = React.useState<State>(memoryState)

  React.useEffect(() => {
    listeners.push(setState)
    return () => {
      const index = listeners.indexOf(setState)
      if (index > -1) {
        listeners.splice(index, 1)
      }
    }
  }, [state])

  return {
    ...state,
    toast,
  }
}

export { useToast, toast }
```
</details>

#### Form Bileşeni (Web)

<details>
<summary>Web: Form Bileşenleri</summary>

```typescript
// FILE: web/src/components/ui/form.tsx
// shadcn/ui form üzerine şekillendirilmiş hali

"use client"

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { Controller, FormProvider, useFormContext, type FieldPath, type FieldValues } from "react-hook-form"

import { cn } from "@/lib/utils"
import { Label } from "@/components/ui/label"

const Form = FormProvider

type FormFieldContextValue<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> = {
  name: TName
}

const FormFieldContext = React.createContext<FormFieldContextValue>(
  {} as FormFieldContextValue
)

const FormField = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
>(
  props: React.PropsWithChildren<Controller<TFieldValues, TName>>
) => {
  return (
    <FormFieldContext.Provider value={{ name: props.name }}>
      <Controller {...props} />
    </FormFieldContext.Provider>
  )
}

const useFormField = () => {
  const fieldContext = React.useContext(FormFieldContext)
  const itemContext = React.useContext(FormItemContext)
  const { getFieldState, formState } = useFormContext()

  const fieldState = getFieldState(fieldContext.name, formState)

  if (!fieldContext.name) {
    throw new Error("useFormField should be used within <FormField>")
  }

  const { id } = itemContext

  return {
    id,
    name: fieldContext.name,
    formItemContext: itemContext,
    fieldState,
    formState,
    ...fieldState,
  }
}

type FormItemContextValue = {
  id: string
}

const FormItemContext = React.createContext<FormItemContextValue>(
  {} as FormItemContextValue
)

const FormItem = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const id = React.useId()

  return (
    <FormItemContext.Provider value={{ id }}>
      <div ref={ref} className={cn("space-y-2", className)} {...props} />
    </FormItemContext.Provider>
  )
})
FormItem.displayName = "FormItem"

const FormLabel = React.forwardRef<
  React.ElementRef<typeof Label>,
  React.ComponentPropsWithoutRef<typeof Label>
>(({ className, ...props }, ref) => {
  const { error, formItemContext } = useFormField()

  return (
    <Label
      ref={ref}
      className={cn(error && "text-error", className)}
      htmlFor={formItemContext.id}
      {...props}
    />
  )
})
FormLabel.displayName = "FormLabel"

const FormControl = React.forwardRef<
  React.ElementRef<typeof Slot>,
  React.ComponentPropsWithoutRef<typeof Slot>
>(({ ...props }, ref) => {
  const { formItemContext } = useFormField()

  return (
    <Slot
      ref={ref}
      id={formItemContext.id}
      aria-describedby={`${formItemContext.id}-description`}
      aria-invalid={false} // Error state will be handled by aria-describedby
      {...props}
    />
  )
})
FormControl.displayName = "FormControl"

const FormDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => {
  const { formItemContext } = useFormField()

  return (
    <p
      ref={ref}
      id={`${formItemContext.id}-description`}
      className={cn("text-sm text-text-secondary", className)}
      {...props}
    />
  )
})
FormDescription.displayName = "FormDescription"

const FormMessage = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, children, ...props }, ref) => {
  const { error, formItemContext } = useFormField()
  const body = error ? String(error?.message) : children

  if (!body) {
    return null
  }

  return (
    <p
      ref={ref}
      id={`${formItemContext.id}-form-item-message`}
      className={cn("text-sm font-medium text-error", className)}
      {...props}
    >
      {body}
    </p>
  )
})
FormMessage.displayName = "FormMessage"

export {
  useFormField,
  Form,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
  FormField,
}
```
</details>

#### Navigation Bar (Web Header)

**Layout:**
- Sol üstte logo/site adı (`Barbie Stili`).
- Ortada navigasyon menüsü (`Dashboard`, `Elbim`, `Koleksiyonlar`, `Kombinler`, `Profil`).
- Sağ üstte profil avatarı/çıkış butonu, belki bir de "Yeni Kıyafet Ekle" butonu.

**Desktop Wireframe:**
```
+-------------------------------------------------------------------+
| [Barbie Stili]   [Dashboard] [Elbim] [Koleksiyonlar] [Kombinler] | [Yeni Kıyafet Ekle] [Profil Avatarı] |
+-------------------------------------------------------------------+
```

**Mobile Wireframe (Responsive - Menu Button ile açılır):**
```
+------------------------------------+
| [Barbie Stili]                     [☰] | (Menu Kapatıcı)
+------------------------------------+
(Menü Açıkken)
+------------------------------------+
| [Barbie Stili]                     [X] |
|                                    |
| [Dashboard]                        |
| [Elbim]                            |
| [Koleksiyonlar]                    |
| [Kombinler]                        |
| [Profil]                           |
|                                    |
| [Yeni Kıyafet Ekle]                |
| [Çıkış Yap]                          |
+------------------------------------+
```

#### Navigation Bar (Mobile Bottom Tab) - Tasarım Metni

- 5 ana ekran için alt navigasyon barı olacak. İkonlar ve metinler.
- Her ikon için özel Barbie temalı, feminen ve anlaşılır ikonlar seçilecek.
- Aktif tab, `primary` rengiyle vurgulanacak ve metni `text-primary` olacak. Diğerleri `text-secondary`.
- İkonlar için React Native Vector Icons kullanılabilir (örneğin FontAwesome veya MaterialCommunityIcons).

**Wireframe (Mobile Bottom Tab):**
```
+------------------------------------+
|                                    |
|  (Ekran İçeriği)                   |
|                                    |
|                                    |
+------------------------------------+
| [🏠] [👚] [✨] [👗] [👤] |
| Dash Elbim Kole Komb Profil |
+------------------------------------+
```

### A3. Animasyon & Geçişler

- **Sayfa Geçişleri (Web):** `next/navigation` ile sayfa değişimlerinde hafif bir `fade-in` efekti. Yükleme durumlarında yukarıdan inen zarif bir yükleme çubuğu (Next.js `loading.tsx` ile).
- **Sayfa Geçişleri (React Native):** `react-native-reanimated` ve `react-navigation-stack/tabs` ile `fade-in-from-right` veya `slide-from-bottom` gibi yumuşak geçişler.
- **Loading Skeleton Bileşenleri:**
  - Kıyafet listelerinde veya koleksiyonlarda, içerik yüklenene kadar yuvarlak köşeli, pastel renkli "hayalet" kartlar.
  - Avatarlar ve küçük resimler için dairesel veya kare "iskelet" kutular.
  - Metin alanları için dikdörtgen "iskelet" çubuklar.
- **Micro-interactions:**
  - Butonlara basıldığında hafif `scale` efekti.
  - Favorilere ekleme gibi eylemlerde ikonun renginin değişmesi ve hafif bir `pop` animasyonu.
  - Kıyafet seçimi yapıldığında odaklanan öğenin hafif büyüyüp parlaması.

### A4. Responsive Tasarım (Web)

- **Mobile-first breakpoint stratejisi:**
  - `sm`: 640px
  - `md`: 768px
  - `lg`: 1024px
  - `xl`: 1280px
  - `2xl`: 1536px
- **Kritik Sayfalar:**
  - **Login/Register:** Mobil görünümde tek sütunlu, merkezlenmiş form, geniş ekranlarda iki sütunlu veya yan yana bir görselle desteklenmiş layout.
  - **Dashboard:** Mobil cihazlarda kartlar dikey yığılır, geniş ekranlarda grid yapısı.
  - **Kıyafet/Koleksiyon listeleri:** Grid yapısı mobil cihazlarda 1-2 sütun, tabletlerde 2-3 sütun, masaüstünde 3-4 sütun olacak şekilde ayarlanır.
  - **Profil Sayfası:** Bilgiler ve aksiyonlar mobil cihazlarda alt alta, geniş ekranlarda yan yana veya kartlar içinde düzenlenir.
- **Navigasyon:** Web header mobil görünümde hamburger menüye dönüşecek.

---

## BÖLÜM B · UYGULAMA METİNLERİ (UX Writing / Copywriting)

### B1. Genel Metin Tonu

- **Marka Sesi:** Neşeli, ilham verici, arkadaş canlısı, şık ve destekleyici. Kullanıcıya kendini özel ve modanın bir parçası hissettirir.
- **Ton Tanımı:**
    - **Samimi ama Profesyonel:** Kullanıcıyla "sen" diye hitap eder, sıcak bir diyalog kurar ancak güven veren bir duruş sergiler.
    - **Pozitif ve Övgü Dolu:** Kullanıcının yaratıcılığını ve seçimlerini destekler. "Harika bir seçim!", "İnanılmaz kombin!" gibi ifadeler kullanır.
    - **Kolaylaştırıcı:** Karmaşık terimlerden kaçınır, yönlendirmeleri net ve basittir.

### B2. Ekran Metinleri

#### Giriş / Kayıt Ekranları (`Login`, `Register`)

- **Başlık (Login):** "Barbie Dünyasına Hoş Geldin!"
- **Alt Başlık (Login):** "En şık kombinlerini yaratmaya hazır mısın?"
- **E-posta Placeholder:** "E-posta adresin"
- **Şifre Placeholder:** "Şifren"
- **Buton (Login):** "Giriş Yap"
- **Link (Forgot Password):** "Şifremi unuttum"
- **Link (Register Call to Action):** "Hesabın yok mu? Hemen Katıl!"

- **Başlık (Register):** "Yeni Bir Başlangıç!"
- **Alt Başlık (Register):** "Moda serüvenine ilk adımını at."
- **Kullanıcı Adı Placeholder:** "Kullanıcı adın"
- **E-posta Placeholder:** "E-posta adresin"
- **Şifre Placeholder:** "En az 8 karakterli şifren"
- **Şifre Tekrar Placeholder:** "Şifreni tekrar yaz"
- **Buton (Register):** "Hesap Oluştur"
- **Link (Login Call to Action):** "Zaten bir hesabın var mı? Giriş Yap!"

#### Dashboard Ekranı

- **Başlık:** "Bugün Ne Giymeli?"
- **Alt Başlık (karşılama):** "Merhaba [Kullanıcı Adı], bugün hangi stil seninkini yansıtırız?"
- **Kıyafet Önerisi Kart Başlığı:** "Günün İlham Veren Kombini"
- **Boş Durum Mesajı:** "Henüz hiç kıyafetin yok mu? Gardırobunu doldurmaya başla!"
- **Yükleme Mesajı:** "Dolabına göz atıyoruz..."
- **Buton:** "Yeni Kıyafet Ekle"

#### Elbim Ekranı (Kıyafet Listesi)

- **Başlık:** "Elbim"
- **Alt Başlık:** "Tüm kıyafetlerin burada seni bekliyor."
- **Arama Placeholder:** "Kıyafet ara..."
- **Boş Durum Mesajı:** "Gardırobun biraz boş görünüyor. Yeni parçalar ekleyelim mi?"
- **Buton:** "Yeni Kıyafet Yükle"
- **Kart Başlıkları:** "Elbise", "Üst", "Etek", "Aksesuar"
- **Kart Alt Yazı:** "Koleksiyonlarında", "Favorilerin arasında"

#### Koleksiyonlar Ekranı

- **Başlık:** "Koleksiyonların"
- **Alt Başlık:** "Stil hikayelerin, özenle seçilmiş kombinlerin."
- **Boş Durum Mesajı:** "Henüz hiç koleksiyonun yok. Kendi moda dünyanı yarat!"
- **Buton:** "Yeni Koleksiyon Oluştur"
- **Kart Başlığı:** "Yaz Tatili Stilim", "Parti Kombinleri", "Günlük Şıklık"

#### Kombinler Ekranı

- **Başlık:** "Kombinlerin"
- **Alt Başlık:** "İlham veren tarzlar, senin imzanla."
- **Boş Durum Mesajı:** "Henüz hiç kombin oluşturmadın. Yaratıcılığını konuşturma zamanı!"
- **Buton:** "Yeni Kombin Yarat"
- **Kombin Kart Başlığı:** "Günün Kombini", "Benim Favori Kombinim"
- **Aksiyon Butonu:** "Daha Fazla Detay", "Bu kombini düzenle"

#### Profil Ekranı

- **Başlık:** "Profilin"
- **Alt Başlık:** "Kişisel bilgilerin ve ayarların."
- **Bölüm Başlığı:** "Hesap Bilgileri"
- **Kullanıcı Adı Label:** "Kullanıcı Adı:"
- **E-posta Label:** "E-posta:"
- **Buton (Ayarlar):** "Ayarları Düzenle"
- **Buton (Şifre Değiştir):** "Şifremi Değiştir"
- **Buton (Çıkış Yap):** "Çıkış Yap"
- **Bölüm Başlığı:** "Tercihler"
- **Switch Label:** "Bildirimler açık"
- **Switch Label:** "E-posta güncellemeleri al"

### B3. Hata & Doğrulama Mesajları

- **Genel Form Doğrulama Hatası:** "Lütfen tüm alanları doğru ve eksiksiz doldur."
- **E-posta Form Hatası:**
    - Boş: "E-posta adresini girmek zorundasın."
    - Geçersiz format: "Geçerli bir e-posta adresi yazmalısın."
- **Şifre Form Hatası:**
    - Boş: "Şifren boş bırakılamaz."
    - Kısa: "Şifren en az 8 karakter olmalı."
    - Tekrar uyuşmazlığı: "Şifreler eşleşmiyor."
- **Kullanıcı Adı Form Hatası:**
    - Boş: "Kullanıcı adı gerekli."
    - Kısa: "Kullanıcı adın en az 3 karakter olmalı."
- **API Hata Mesajları (Kullanıcıya Gösterilecek):**
    - **Genel Hata:** "Bir şeyler ters gitti. Lütfen daha sonra tekrar dene."
    - **Giriş Başarısız:** "E-posta veya şifre yanlış. Lütfen tekrar dene."
    - **Kayıt Başarısız (E-posta zaten var):** "Bu e-posta adresi zaten kullanılıyor."
    - **Kayıt Başarısız (Kullanıcı adı zaten var):** "Bu kullanıcı adı zaten alınmış."
    - **Yetkilendirme Başarısız:** "Bu eylemi yapmak için yetkin yok. Lütfen tekrar giriş yap."
    - **Veri Bulunamadı (404):** "Aradığın kıyafet, kombin veya koleksiyon bulunamadı."
    - **Server Hatası (500):** "Sunucularımızda bir sorun var. En kısa sürede çözmek için çalışıyoruz."
- **Ağ Hatası:** "İnternet bağlantın yok gibi görünüyor. Lütfen bağlantını kontrol et."
- **Zaman Aşımı:** "İsteğin zaman aşımına uğradı. Lütfen tekrar dene."

### B4. Bildirim & Uyarı Metinleri

- **Push Notification Başlığı:** "Yeni Stil İpuçları!", "Gardırobun Seni Özledi!"
- **Push Notification İçeriği:**
    - "En son moda trendlerini kaçırma! Yeni koleksiyon şimdi yayında."
    - "Bugün ne giyeceğine karar veremedin mi? Göz alıcı kombinler seni bekliyor!"
    - "Koleksiyonlarını güncelledin mi? Yeni parçalar eklemenin tam zamanı!"
- **In-App Toast/Alert Mesajları:**
    - **Başarı:** "Kıyafet başarıyla eklendi!", "Kombinin kaydedildi!", "Ayarların güncellendi!"
    - **Uyarı:** "Bu öğeyi silmek istediğine emin misin?", "Değişikliklerin kaydedilmedi."
    - **Bilgi:** "Yeni özellikler keşfet!", "Profilini tamamla ve daha fazla stil önerisi al."
- **Onay Diyalog Metinleri:**
    - **Başlık:** "Bu Öğeyi Silmek İstiyor Musun?"
    - **İçerik:** "Bu işlem geri alınamaz. Silmek istediğine emin misin?"
    - **Buton (Onay):** "Evet, Sil"
    - **Buton (İptal):** "İptal"

### B5. Onboarding & Yardım Metinleri

- **Karşılama Ekranı Metinleri (İlk Açılış):**
    - **Ekran 1 Başlık:** "Hayalindeki Gardırop Parmaklarının Ucunda"
    - **Ekran 1 İçerik:** "Binlerce kıyafeti dene, kendi koleksiyonlarını oluştur ve tarzını yansıt."
    - **Ekran 2 Başlık:** "Sınırsız Kombin Seçeneği"
    - **Ekran 2 İçerik:** "Farklı parçaları birleştir, eşleştir ve yepyeni kombinler keşfet."
    - **Ekran 3 Başlık:** "Moda Dünyanı Yarat!"
    - **Ekran 3 İçerik:** "Kendi stilini tanımla, ilham al ve moda ikonu ol."
    - **Buton:** "Başla!", "Sonraki Adım"
- **Tooltip ve Yardım Açıklamaları:**
    - **Kıyafet Yükleme Butonu:** "Kendi kıyafetlerinin resimlerini yükle ve giydirme oyuna dahil et!"
    - **Koleksiyon Oluşturma:** "Favori kıyafetlerini bir araya getirerek yeni koleksiyonlar oluştur."
    - **Profil Resmi:** "Kendini yansıtan bir profil resmi seç."
- **İzin İsteme Diyalogları:**
    - **Kamera İzni:** "Kıyafetlerini yükleyebilmek için kamerana erişim izni vermen gerekiyor." (Butonlar: "İzin Ver", "Atla")
    - **Bildirim İzni:** "Moda dünyasından popüler trendleri ve özel kombin önerilerini kaçırmamak için bildirimleri aç." (Butonlar: "Bildirimleri Aç", "Şimdilik Hayır")

### B6. Sabitler Dosyası (metinler Türkçe)

```typescript
// FILE: mobile/src/constants/strings.ts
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
```

```typescript
// FILE: web/src/lib/strings.ts
// web/src/lib/strings.ts içeriği mobile/src/constants/strings.ts ile aynı olacaktır.
// Sadece import/export sistemleri ve platforma özgü tipler (ImageSourcePropType gibi) farklılık gösterebilir.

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
    cardSubtitles: { // Bunlar aslında dinamik, text örneği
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
    pushBodyTrends: string