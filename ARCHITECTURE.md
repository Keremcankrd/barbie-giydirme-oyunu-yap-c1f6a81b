# Barbie Giydirme Oyunu — Kapsamlı Mimari Tasarım

> **Proje Kodu:** `DRESSUP_V1`
> **Stack:** React Native + Expo | Next.js 14 | Node.js + Express | PostgreSQL + Prisma | Cloudflare R2

---

## İçindekiler

1. [Veritabanı Şeması](#1-veritabanı-şeması)
2. [Auth Sistemi](#2-auth-sistemi)
3. [API Endpoint Kataloğu](#3-api-endpoint-kataloğu)
4. [Business Logic Katmanları](#4-business-logic-katmanları)
5. [Mobile Uygulama Mimarisi](#5-mobile-uygulama-mimarisi)
6. [Web Sitesi Mimarisi](#6-web-sitesi-mimarisi)
7. [Teknik Kararlar ve Gerekçeler](#7-teknik-kararlar-ve-gerekçeler)

---

## 1. Veritabanı Şeması

### Tasarım Kararları

- Kıyafet özellikleri (renk varyantları, katman sırası, mesh pozisyonu) `JSONB` olarak saklanır — sabit kolonlar yerine bu tercih edilir çünkü her aksesuarın özellik seti birbirinden farklıdır.
- Outfit kombinasyonları junction table üzerinden tutulur, "anlık fotoğraf" mantığıyla `snapshotData` JSONB kolonu eklenir (aksesuarlar silinse bile kayıtlı kombinasyon bozulmaz).
- Soft delete tüm içerik tablolarında zorunludur (admin içerik kaldırdığında aktif oyuncuların deneyimi bozulmamalı).

```prisma
// schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ─────────────────────────────────────────
// ENUM TANIMLAMALARI
// ─────────────────────────────────────────

enum Role {
  ADMIN
  MODERATOR
  USER
}

enum ClothingCategory {
  HAIR
  TOP
  BOTTOM
  DRESS
  SHOES
  ACCESSORY_HEAD
  ACCESSORY_NECK
  ACCESSORY_HAND
  BACKGROUND
  SKIN
}

enum Rarity {
  COMMON
  UNCOMMON
  RARE
  EPIC
  LEGENDARY
}

enum AchievementType {
  OUTFIT_COUNT
  COMBINATION_UNIQUE
  LOGIN_STREAK
  COLLECTION_COMPLETE
}

// ─────────────────────────────────────────
// AUTH & KULLANICI
// ─────────────────────────────────────────

model User {
  id           String    @id @default(uuid())
  email        String    @unique
  username     String    @unique
  passwordHash String
  role         Role      @default(USER)
  avatarUrl    String?
  isVerified   Boolean   @default(false)
  isActive     Boolean   @default(true)
  createdAt    DateTime  @default(now())
  updatedAt    DateTime  @updatedAt
  deletedAt    DateTime?

  // Relations
  profile         UserProfile?
  refreshTokens   RefreshToken[]
  inventory       UserInventory[]
  outfits         Outfit[]
  likedOutfits    OutfitLike[]
  savedCombos     SavedCombination[]
  achievements    UserAchievement[]
  followings      UserFollow[]       @relation("follower")
  followers       UserFollow[]       @relation("following")

  @@index([email])
  @@index([username])
  @@index([deletedAt])
  @@map("users")
}

model UserProfile {
  id          String   @id @default(uuid())
  userId      String   @unique
  displayName String?
  bio         String?
  country     String?
  birthDate   DateTime?
  totalPoints Int      @default(0)
  level       Int      @default(1)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@map("user_profiles")
}

model RefreshToken {
  id          String    @id @default(uuid())
  userId      String
  tokenHash   String    @unique   // bcrypt hash — düz token değil
  deviceInfo  String?             // "iPhone 14, iOS 17"
  ipAddress   String?
  isRevoked   Boolean   @default(false)
  expiresAt   DateTime
  createdAt   DateTime  @default(now())
  lastUsedAt  DateTime?

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId])
  @@index([tokenHash])
  @@index([expiresAt])
  @@map("refresh_tokens")
}

model UserFollow {
  followerId  String
  followingId String
  createdAt   DateTime @default(now())

  follower  User @relation("follower",  fields: [followerId],  references: [id], onDelete: Cascade)
  following User @relation("following", fields: [followingId], references: [id], onDelete: Cascade)

  @@id([followerId, followingId])
  @@index([followerId])
  @@index([followingId])
  @@map("user_follows")
}

// ─────────────────────────────────────────
// İÇERİK — KIYAFETler & AKSESUARLAR
// ─────────────────────────────────────────

model Collection {
  id          String    @id @default(uuid())
  name        String
  slug        String    @unique
  description String?
  coverUrl    String?
  isActive    Boolean   @default(true)
  sortOrder   Int       @default(0)
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
  deletedAt   DateTime?

  clothingItems ClothingItem[]

  @@index([slug])
  @@index([isActive])
  @@map("collections")
}

model ClothingItem {
  id           String           @id @default(uuid())
  collectionId String?
  name         String
  slug         String           @unique
  description  String?
  category     ClothingCategory
  rarity       Rarity           @default(COMMON)
  
  // Asset bilgileri
  imageUrl     String           // Cloudflare R2 URL — tam kıyafet görseli
  thumbnailUrl String           // Optimize edilmiş küçük görsel
  layerOrder   Int              // Canvas render sırası (0=arka plan, 99=ön plan)
  
  // JSONB — kıyafet teknik özellikleri
  // Örnek: { "offsetX": 10, "offsetY": -5, "scaleX": 1.0, "pivotPoint": "shoulder", "colorVariants": [...] }
  renderConfig Json             @default("{}")
  
  // Oyun mekanikleri
  isDefault    Boolean          @default(false)  // Başlangıç kıyafetleri
  isLocked     Boolean          @default(false)  // Premium içerik
  pointCost    Int              @default(0)       // Satın alma maliyeti
  
  // Meta
  tags         String[]
  createdAt    DateTime         @default(now())
  updatedAt    DateTime         @updatedAt
  deletedAt    DateTime?

  collection      Collection?       @relation(fields: [collectionId], references: [id])
  inventoryItems  UserInventory[]
  outfitSlots     OutfitSlot[]

  @@index([category])
  @@index([collectionId])
  @@index([rarity])
  @@index([isDefault])
  @@index([deletedAt])
  // Full-text search için
  @@index([tags], type: Gin)
  @@map("clothing_items")
}

// ─────────────────────────────────────────
// ENVANTER SİSTEMİ
// ─────────────────────────────────────────

model UserInventory {
  id             String       @id @default(uuid())
  userId         String
  clothingItemId String
  acquiredAt     DateTime     @default(now())
  acquireMethod  String       // "default" | "purchase" | "reward" | "achievement"
  isFavorite     Boolean      @default(false)

  user         User         @relation(fields: [userId], references: [id], onDelete: Cascade)
  clothingItem ClothingItem @relation(fields: [clothingItemId], references: [id])

  @@unique([userId, clothingItemId])  // Aynı item iki kez envanterde olamaz
  @@index([userId])
  @@index([clothingItemId])
  @@map("user_inventories")
}

// ─────────────────────────────────────────
// OUTFIT & KOMBİNASYON SİSTEMİ
// ─────────────────────────────────────────

model Outfit {
  id           String    @id @default(uuid())
  userId       String
  name         String
  description  String?
  previewUrl   String?   // Render edilmiş kombinasyon görseli (R2)
  isPublic     Boolean   @default(false)
  
  // Snapshot: Aksesuarlar silinse bile kombinasyon korunur
  // Örnek: { "items": [{"itemId": "xxx", "name": "Red Dress", "layerOrder": 5}] }
  snapshotData Json      @default("{}")
  
  likeCount    Int       @default(0)
  viewCount    Int       @default(0)
  createdAt    DateTime  @default(now())
  updatedAt    DateTime  @updatedAt
  deletedAt    DateTime?

  user   User         @relation(fields: [userId], references: [id], onDelete: Cascade)
  slots  OutfitSlot[]
  likes  OutfitLike[]
  savedBy SavedCombination[]

  @@index([userId])
  @@index([isPublic])
  @@index([likeCount])
  @@index([deletedAt])
  @@map("outfits")
}

model OutfitSlot {
  id             String @id @default(uuid())
  outfitId       String
  clothingItemId String
  category       ClothingCategory
  // Item-level override (özel pozisyon ayarı)
  overrideConfig Json   @default("{}")

  outfit       Outfit       @relation(fields: [outfitId], references: [id], onDelete: Cascade)
  clothingItem ClothingItem @relation(fields: [clothingItemId], references: [id])

  @@unique([outfitId, category])  // Her outfit'te her kategoriden bir item
  @@index([outfitId])
  @@map("outfit_slots")
}

model OutfitLike {
  userId    String
  outfitId  String
  createdAt DateTime @default(now())

  user   User   @relation(fields: [userId], references: [id], onDelete: Cascade)
  outfit Outfit @relation(fields: [outfitId], references: [id], onDelete: Cascade)

  @@id([userId, outfitId])
  @@index([outfitId])
  @@map("outfit_likes")
}

model SavedCombination {
  id        String   @id @default(uuid())
  userId    String
  outfitId  String
  savedAt   DateTime @default(now())

  user   User   @relation(fields: [userId], references: [id], onDelete: Cascade)
  outfit Outfit @relation(fields: [outfitId], references: [id], onDelete: Cascade)

  @@unique([userId, outfitId])
  @@index([userId])
  @@map("saved_combinations")
}

// ─────────────────────────────────────────
// GAMİFİKASYON
// ─────────────────────────────────────────

model Achievement {
  id          String          @id @default(uuid())
  code        String          @unique  // "FIRST_OUTFIT", "100_COMBINATIONS"
  name        String
  description String
  iconUrl     String?
  type        AchievementType
  threshold   Int             // Eşik değeri (ör: 10 outfit için 10)
  rewardPoints Int            @default(0)
  createdAt   DateTime        @default(now())

  userAchievements UserAchievement[]

  @@map("achievements")
}

model UserAchievement {
  id            String    @id @default(uuid())
  userId        String
  achievementId String
  unlockedAt    DateTime  @default(now())
  progress      Int       @default(0)
  isCompleted   Boolean   @default(false)

  user        User        @relation(fields: [userId], references: [id], onDelete: Cascade)
  achievement Achievement @relation(fields: [achievementId], references: [id])

  @@unique([userId, achievementId])
  @@index([userId])
  @@map("user_achievements")
}
```

### Entity İlişki Özeti

```
User ─────1──── UserProfile
User ─────N──── RefreshToken
User ─────N──── UserInventory ────N──── ClothingItem
User ─────N──── Outfit ────────── N──── OutfitSlot ─── ClothingItem
Outfit ────N─── OutfitLike ─────────── User
Collection ─1── N ClothingItem
Achievement ─1─ N UserAchievement ──── User
```

---

## 2. Auth Sistemi

### JWT Akış Diyagramı

```
┌─────────────┐         ┌─────────────────┐        ┌──────────────┐
│  İstemci    │         │   Auth Service  │        │  PostgreSQL  │
└──────┬──────┘         └────────┬────────┘        └──────┬───────┘
       │                         │                         │
       │  POST /auth/login        │                         │
       │  {email, password}       │                         │
       │─────────────────────────>│                         │
       │                         │  SELECT user WHERE email │
       │                         │─────────────────────────>│
       │                         │<─────────────────────────│
       │                         │  bcrypt.compare()        │
       │                         │                         │
       │                         │  accessToken  (15dk, JWT)│
       │                         │  refreshToken (UUID)     │
       │                         │  hash(refreshToken)──────>│ INSERT refresh_tokens
       │                         │                         │
       │  200 { accessToken,     │                         │
       │        refreshToken }   │                         │
       │<─────────────────────────│                         │
       │                         │                         │
       │  GET /api/v1/me         │                         │
       │  Authorization: Bearer {accessToken}              │
       │─────────────────────────>│                         │
       │                         │  verify(JWT) ✓          │
       │                         │  req.user = payload     │
       │  200 { user }           │                         │
       │<─────────────────────────│                         │
       │                         │                         │
       │  [Access token süresi doldu]                      │
       │                         │                         │
       │  POST /auth/refresh     │                         │
       │  {refreshToken}         │                         │
       │─────────────────────────>│                         │
       │                         │  hash(refreshToken)──────>│ SELECT + isRevoked check
       │                         │<─────────────────────────│
       │                         │  Token geçerli ✓         │
       │                         │  Eski token REVOKE ───────>│ UPDATE isRevoked=true
       │                         │  Yeni çift oluştur        │
       │                         │  Yeni token kaydı ────────>│ INSERT
       │  200 { accessToken,     │                         │
       │        refreshToken }   │                         │
       │<─────────────────────────│                         │
```

### JWT Payload Tasarımı

```typescript
// Access Token Payload — minimal, stateless
interface AccessTokenPayload {
  sub: string;        // userId (UUID)
  email: string;
  role: Role;
  iat: number;        // issued at
  exp: number;        // 15 dakika sonra
}

// Refresh Token — veritabanında saklanır, payload taşımaz
// Sadece kriptografik güvenli random UUID
// Veritabanında bcrypt hash'i tutulur (token çalınsa bile DB saldırısı işe yaramaz)
```

### Middleware Zinciri

```typescript
// middleware/authenticate.ts
export const authenticate = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader?.startsWith('Bearer ')) {
    throw new UnauthorizedError('TOKEN_MISSING');
  }
  
  const token = authHeader.split(' ')[1];
  
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET) as AccessTokenPayload;
    req.user = payload;
    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      throw new UnauthorizedError('TOKEN_EXPIRED');
    }
    throw new UnauthorizedError('TOKEN_INVALID');
  }
};

// middleware/authorize.ts
export const authorize = (...roles: Role[]) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      throw new ForbiddenError('INSUFFICIENT_PERMISSIONS');
    }
    next();
  };
};

// Kullanım örneği — route seviyesinde
router.delete(
  '/clothing/:id',
  authenticate,
  authorize('ADMIN', 'MODERATOR'),
  ClothingController.delete
);

// Rate limit middleware — auth endpoint'lere özel sıkı limit
export const authRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,  // 15 dakika
  max: 10,
  message: { error: { code: 'RATE_LIMIT_EXCEEDED', message: 'Too many attempts' } }
});
```

### RBAC Tablosu

| Kaynak | USER | MODERATOR | ADMIN |
|--------|------|-----------|-------|
| Kendi profilini okuma/güncelleme | ✅ | ✅ | ✅ |
| Outfit oluşturma/silme | ✅ (kendi) | ✅ (kendi) | ✅ (hepsi) |
| Başkasının outfitini görme (public) | ✅ | ✅ | ✅ |
| ClothingItem CRUD | ❌ | ✅ (create/update) | ✅ |
| Collection CRUD | ❌ | ❌ | ✅ |
| Kullanıcı yönetimi | ❌ | ❌ | ✅ |
| Tüm istatistikler | ❌ | ❌ | ✅ |

---

## 3. API Endpoint Kataloğu

### Genel Kurallar

```
Base URL: /api/v1
Content-Type: application/json
Auth: Authorization: Bearer {accessToken}

Pagination Response:
{
  "data": [...],
  "pagination": {
    "total": 150,
    "page": 1,
    "limit": 20,
    "totalPages": 8,
    "hasNext": true,
    "hasPrev": false
  }
}

Error Response:
{
  "error": {
    "code": "RESOURCE_NOT_FOUND",       // machine-readable
    "message": "Clothing item not found", // human-readable
    "details": { "field": "id" }          // opsiyonel, validation hataları için
  }
}
```

### 3.1 Auth Endpoints

| Method | Path | Auth | Açıklama |
|--------|------|------|----------|
| POST | `/auth/register` | ❌ | Yeni kullanıcı kaydı |
| POST | `/auth/login` | ❌ | Giriş, token çifti döner |
| POST | `/auth/refresh` | ❌ | Access token yenile |
| POST | `/auth/logout` | ✅ | Refresh token'ı iptal et |
| POST | `/auth/logout-all` | ✅ | Tüm cihazlarda çıkış |
| POST | `/auth/forgot-password` | ❌ | Reset e-postası gönder |
| POST | `/auth/reset-password` | ❌ | Şifre sıfırla |
| POST | `/auth/verify-email` | ❌ | E-posta doğrula |

```typescript
// POST /auth/register
Request: {
  email: string,        // valid email
  username: string,     // 3-20 char, alphanumeric + underscore
  password: string      // min 8 char, 1 uppercase, 1 number
}
Response 201: {
  user: { id, email, username, role },
  accessToken: string,
  refreshToken: string
}
Errors: 409 EMAIL_EXISTS | 409 USERNAME_EXISTS | 422 VALIDATION_ERROR

// POST /auth/login
Request: { email: string, password: string }
Response 200: {
  user: { id, email, username, role, avatarUrl },
  accessToken: string,
  refreshToken: string
}
Errors: 401 INVALID_CREDENTIALS | 403 ACCOUNT_DISABLED

// POST /auth/refresh
Request: { refreshToken: string }
Response 200: { accessToken: string, refreshToken: string }
Errors: 401 TOKEN_INVALID | 401 TOKEN_EXPIRED | 401 TOKEN_REVOKED
```

### 3.2 User Endpoints

| Method | Path | Auth | Role | Açıklama |
|--------|------|------|------|----------|
| GET | `/users/me` | ✅ | USER | Kendi profili |
| PATCH | `/users/me` | ✅ | USER | Profil güncelle |
| POST | `/users/me/avatar` | ✅ | USER | Avatar yükle |
| GET | `/users/:username` | ✅ | USER | Public profil |
| GET | `/users/:id/outfits` | ✅ | USER | Kullanıcı outfitleri |
| POST | `/users/:id/follow` | ✅ | USER | Takip et |
| DELETE | `/users/:id/follow` | ✅ | USER | Takibi bırak |
| GET | `/users` | ✅ | ADMIN | Tüm kullanıcılar |
| PATCH | `/users/:id/role` | ✅ | ADMIN | Rol güncelle |
| DELETE | `/users/:id` | ✅ | ADMIN | Soft delete |

```typescript
// PATCH /users/me
Request: {
  displayName?: string,
  bio?: string,
  country?: string
}
Response 200: { user: UserProfileDTO }

// POST /users/me/avatar  (multipart/form-data)
Request: FormData { avatar: File }  // max 5MB, jpg/png/webp
Response 200: { avatarUrl: string }
```

### 3.3 Clothing Items Endpoints

| Method | Path | Auth | Role | Açıklama |
|--------|------|------|------|----------|
| GET | `/clothing` | ❌ | - | Liste (filtreli) |
| GET | `/clothing/:id` | ❌ | - | Detay |
| POST | `/clothing` | ✅ | MODERATOR+ | Yeni item |
| PATCH | `/clothing/:id` | ✅ | MODERATOR+ | Güncelle |
| DELETE | `/clothing/:id` | ✅ | ADMIN | Soft delete |
| POST | `/clothing/:id/image` | ✅ | MODERATOR+ | Görsel yükle |

```typescript
// GET /clothing?category=TOP&rarity=RARE&collectionId=xxx&page=1&limit=20&tags=summer
Response 200: {
  data: ClothingItemDTO[],
  pagination: PaginationDTO
}

// POST /clothing
Request: {
  name: string,
  description?: string,
  category: ClothingCategory,
  rarity?: Rarity,
  layerOrder: number,           // 0-99
  collectionId?: string,
  renderConfig?: {
    offsetX?: number,
    offsetY?: number,
    scaleX?: number,
    scaleY?: number,
    pivotPoint?: string,
    colorVariants?: Array<{
      name: string,
      hexColor: string,
      imageUrl: string
    }>
  },
  tags?: string[],
  pointCost?: number
}
Response 201: { item: ClothingItemDTO }
```

### 3.4 Collections Endpoints

| Method | Path | Auth | Role | Açıklama |
|--------|------|------|------|----------|
| GET | `/collections` | ❌ | - | Aktif koleksiyonlar |
| GET | `/collections/:slug` | ❌ | - | Koleksiyon + itemlar |
| POST | `/collections` | ✅ | ADMIN | Yeni koleksiyon |
| PATCH | `/collections/:id` | ✅ | ADMIN | Güncelle |
| DELETE | `/collections/:id` | ✅ | ADMIN | Soft delete |

### 3.5 Outfit (Kombinasyon) Endpoints

| Method | Path | Auth | Role | Açıklama |
|--------|------|------|------|----------|
| GET | `/outfits` | ❌ | - | Public outfitler (feed) |
| GET | `/outfits/:id` | ❌* | - | Outfit detay |
| POST | `/outfits` | ✅ | USER | Yeni outfit kaydet |
| PATCH | `/outfits/:id` | ✅ | USER | Güncelle (kendi) |
| DELETE | `/outfits/:id` | ✅ | USER | Sil (kendi) |
| POST | `/outfits/:id/like` | ✅ | USER | Beğen |
| DELETE | `/outfits/:id/like` | ✅ | USER | Beğeniyi kaldır |
| POST | `/outfits/:id/save` | ✅ | USER | Kaydet |
| DELETE | `/outfits/:id/save` | ✅ | USER | Kaydı kaldır |
| POST | `/outfits/:id/render` | ✅ | USER | Preview render tetikle |

> *Private outfitler sadece sahibi görebilir

```typescript
// POST /outfits
Request: {
  name: string,
  description?: string,
  isPublic: boolean,
  slots: Array<{
    clothingItemId: string,
    category: ClothingCategory,
    overrideConfig?: Record<string, any>
  }>
}
Response 201: { outfit: OutfitDTO }

// GET /outfits?sort=popular|recent|trending&page=1&limit=20
Response 200: {
  data: OutfitSummaryDTO[],
  pagination: PaginationDTO
}
```

### 3.6 Inventory Endpoints

| Method | Path | Auth | Açıklama |
|--------|------|------|----------|
| GET | `/inventory` | ✅ | Kendi envanteri |
| GET | `/inventory?category=TOP` | ✅ | Kategoriye göre filtrele |
| POST | `/inventory/purchase` | ✅ | Point ile item satın al |
| PATCH | `/inventory/:itemId/favorite` | ✅ | Favori toggle |

```typescript
// POST /inventory/purchase
Request: { clothingItemId: string }
Response 200: { 
  inventoryItem: UserInventoryDTO,
  remainingPoints: number 
}
Errors: 402 INSUFFICIENT_POINTS | 409 ALREADY_OWNED
```

### 3.7 Asset Upload Endpoints

| Method | Path | Auth | Role | Açıklama |
|--------|------|------|------|----------|
| POST | `/assets/presigned-url` | ✅ | MODERATOR+ | R2 presigned URL al |
| POST | `/assets/confirm` | ✅ | MODERATOR+ | Upload tamamlandı bildir |

```typescript
// POST /assets/presigned-url
Request: {
  fileName: string,
  contentType: 'image/jpeg' | 'image/png' | 'image/webp',
  purpose: 'clothing' | 'avatar' | 'outfit-preview'
}
Response 200: {
  uploadUrl: string,    // Cloudflare R2 presigned PUT URL (10 dakika geçerli)
  publicUrl: string,    // CDN URL (upload sonrası aktif)
  key: string           // R2 object key
}

// Upload Flow:
// 1. POST /assets/presigned-url → uploadUrl al
// 2. PUT {uploadUrl} ← direkt R2'ye yükle (backend bypass)
// 3. POST /assets/confirm { key } → DB'ye kaydet
```

### 3.8 Rate Limiting Stratejisi

```typescript
// rate-limit.config.ts
export const rateLimits = {
  // Auth — sıkı
  auth: rateLimit({
    windowMs: 15 * 60 * 1000,  // 15 dakika
    max: 10,
    keyGenerator: (req) => req.ip
  }),
  
  // Genel API — orta
  api: rateLimit({
    windowMs: 60 * 1000,        // 1 dakika
    max: 100,
    keyGenerator: (req) => req.user?.id || req.ip
  }),
  
  // Upload — düşük
  upload: rateLimit({
    windowMs: 60 * 60 * 1000,  // 1 saat
    max: 20,
    keyGenerator: (req) => req.user?.id
  }),
  
  // Outfit render — ayrı limit (CPU intensive)
  render: rateLimit({
    windowMs: 60 * 1000,
    max: 5,
    keyGenerator: (req) => req.user?.id
  })
};
```

---

## 4. Business Logic Katmanları

### 4.1 Katman Mimarisi

```
src/
├── controllers/          # HTTP request/response
│   ├── auth.controller.ts
│   ├── outfit.controller.ts
│   ├── clothing.controller.ts
│   ├── inventory.controller.ts
│   └── asset.controller.ts
│
├── services/             # Business logic
│   ├── auth.service.ts
│   ├── outfit.service.ts
│   ├── clothing.service.ts
│   ├── inventory.service.ts
│   ├── asset.service.ts
│   └── achievement.service.ts
│
├── repositories/         # Veritabanı sorguları
│   ├── user.repository.ts
│   ├── outfit.repository.ts
│   ├── clothing.repository.ts
│   └── inventory.repository.ts
│
├── middleware/
│   ├── authenticate.ts
│   ├── authorize.ts
│   ├── errorHandler.ts
│   └── rateLimiter.ts
│
├── dto/                  # Data Transfer Objects
│   ├── auth.dto.ts
│   ├── outfit.dto.ts
│   └── clothing.dto.ts
│
├── validators/           # Zod şemaları
│   ├── auth.schema.ts
│   ├── outfit.schema.ts
│   └── clothing.schema.ts
│
├── errors/               # Custom error sınıfları
│   └── AppError.ts
│
└── lib/
    ├── prisma.ts
    ├── jwt.ts
    └── r2.ts
```

### 4.2 DTO Tanımları

```typescript
// dto/outfit.dto.ts

export interface ClothingItemDTO {
  id: string;
  name: string;
  slug: string;
  category: ClothingCategory;
  rarity: Rarity;
  imageUrl: string;
  thumbnailUrl: string;
  layerOrder: number;
  renderConfig: Record<string, any>;
  isLocked: boolean;
  pointCost: number;
  tags: string[];
  collectionName?: string;
}

export interface OutfitSlotDTO {
  clothingItemId: string;
  category: ClothingCategory;
  item: ClothingItemDTO;
  overrideConfig: Record<string, any>;
}

export interface OutfitDTO {
  id: string;
  name: string;
  description?: string;
  previewUrl?: string;
  isPublic: boolean;
  likeCount: number;
  viewCount: number;
  slots: OutfitSlotDTO[];
  owner: {
    id: string;
    username: string;
    avatarUrl?: string;
  };
  createdAt: string;
  isLikedByMe?: boolean;
  isSavedByMe?: boolean;
}

export interface OutfitSummaryDTO {
  id: string;
  name: string;
  previewUrl?: string;
  likeCount: number;
  owner: { username: string; avatarUrl?: string };
  createdAt: string;
}

export interface UserInventoryDTO {
  clothingItemId: string;
  item: ClothingItemDTO;
  acquiredAt: string;
  acquireMethod: string;
  isFavorite: boolean;
}
```

### 4.3 Zod Validation Şemaları

```typescript
// validators/outfit.schema.ts
import { z } from 'zod';

export const createOutfitSchema = z.object({
  name: z.string().min(1).max(100),
  description: z.string().max(500).optional(),
  isPublic: z.boolean(),
  slots: z.array(
    z.object({
      clothingItemId: z.string().uuid(),
      category: z.enum([
        'HAIR', 'TOP', 'BOTTOM', 'DRESS',
        'SHOES', 'ACCESSORY_HEAD', 'ACCESSORY_NECK',
        'ACCESSORY_HAND', 'BACKGROUND', 'SKIN'
      ]),
      overrideConfig: z.record(z.any()).optional().default({})
    })
  )
  .min(1, 'En az bir kıyafet gerekli')
  .max(10, 'En fazla 10 slot')
  .refine(
    (slots) => {
      const categories = slots.map(s => s.category);
      return new Set(categories).size === categories.length;
    },
    { message: 'Her kategoriden sadece bir item seçilebilir' }
  )
});

// validators/auth.schema.ts
export const registerSchema = z.object({
  email: z.string().email(),
  username: z
    .string()
    .min(3)
    .max(20)
    .regex(/^[a-zA-Z0-9_]+$/, 'Sadece harf, rakam ve alt çizgi'),
  password: z
    .string()
    .min(8)
    .regex(/[A-Z]/, 'En az 1 büyük harf')
    .regex(/[0-9]/, 'En az 1 rakam')
});
```

### 4.4 Custom Error Sınıfları

```typescript
// errors/AppError.ts

export class AppError extends Error {
  constructor(
    public statusCode: number,
    public code: string,
    message: string,
    public details?: any
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export class ValidationError extends AppError {
  constructor(details: any) {
    super(422, 'VALIDATION_ERROR', 'Validation failed', details);
  }
}

export class UnauthorizedError extends AppError {
  constructor(code = 'UNAUTHORIZED') {
    super(401, code, 'Authentication required');
  }
}

export class ForbiddenError extends AppError {
  constructor(code = 'FORBIDDEN') {
    super(403, code, 'Insufficient permissions');
  }
}

export class NotFoundError extends AppError {
  constructor(resource: string) {
    super(404, 'NOT_FOUND', `${resource} not found`);
  }
}

export class ConflictError extends AppError {
  constructor(code: string, message: string) {
    super(409, code, message);
  }
}

// Global error handler middleware
export const errorHandler = (err, req, res, next) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      error: {
        code: err.code,
        message: err.message,
        ...(err.details && { details: err.details })
      }
    });
  }
  
  // Beklenmeyen hatalar
  console.error('[UNHANDLED ERROR]', err);
  return res.status(500).json({
    error: {
      code: 'INTERNAL_SERVER_ERROR',
      message: 'Something went wrong'
    }
  });
};
```

### 4.5 Servis Katmanı Örnekleri

```typescript
// services/outfit.service.ts

export class OutfitService {
  constructor(
    private outfitRepo: OutfitRepository,
    private inventoryRepo: InventoryRepository,
    private achievementService: AchievementService
  ) {}

  async createOutfit(userId: string, data: CreateOutfitDTO): Promise<OutfitDTO> {
    // 1. Kullanıcının tüm seçilen itemlara sahip olduğunu doğrula
    const ownedItemIds = await this.inventoryRepo.getOwnedItemIds(userId);
    const requestedIds = data.slots.map(s => s.clothingItemId);
    
    // Default itemlar (isDefault=true) envanterde olmasa da kullanılabilir
    const defaultItems = await this.outfitRepo.getDefaultItemIds(requestedIds);
    
    const notOwned = requestedIds.filter(
      id => !ownedItemIds.includes(id) && !defaultItems.includes(id)
    );
    
    if (notOwned.length > 0) {
      throw new ForbiddenError('ITEMS_NOT_OWNED');
    }
    
    // 2. Snapshot data oluştur (item detaylarını şu anki hallerinde kaydet)
    const itemDetails = await this.outfitRepo.getItemDetails(requestedIds);
    const snapshotData = {
      items: itemDetails.map(item => ({
        itemId: item.id,
        name: item.name,
        category: item.category,
        imageUrl: item.imageUrl,
        layerOrder: item.layerOrder,
        renderConfig: item.renderConfig
      }))
    };
    
    // 3. Transaction içinde outfit + slotları oluştur
    const outfit = await prisma.$transaction(async (tx) => {
      const created = await this.outfitRepo.create(
        { userId, ...data, snapshotData },
        tx
      );
      await this.outfitRepo.createSlots(created.id, data.slots, tx);
      return created;
    });
    
    // 4. Achievement kontrolü (fire-and-forget, hata fırlatma)
    this.achievementService
      .checkOutfitAchievements(userId)
      .catch(err => console.error('Achievement check failed:', err));
    
    return this.outfitRepo.findByIdWithDetails(outfit.id);
  }

  async likeOutfit(userId: string, outfitId: string): Promise<void> {
    const outfit = await this.outfitRepo.findById(outfitId);
    if (!outfit) throw new NotFoundError('Outfit');
    if (!outfit.isPublic) throw new ForbiddenError('PRIVATE_OUTFIT');
    
    // Idempotent upsert — tekrar like atarsa hata vermez
    await prisma.$transaction([
      prisma.outfitLike.upsert({
        where: { userId_outfitId: { userId, outfitId } },
        create: { userId, outfitId },
        update: {}
      }),
      // Denormalize likeCount (her sorguda COUNT yapmamak için)
      prisma.outfit.update({
        where: { id: outfitId },
        data: { likeCount: { increment: 1 } }
      })
    ]);
  }
}
```

```typescript
// repositories/outfit.repository.ts

export class OutfitRepository {
  async findPublicFeed(params: {
    sort: 'popular' | 'recent' | 'trending';
    page: number;
    limit: number;
  }) {
    const skip = (params.page - 1) * params.limit;
    
    const orderBy = {
      popular:  { likeCount: 'desc' as const },
      recent:   { createdAt: 'desc' as const },
      // Trending: son 24 saatte en çok beğenilen
      trending: { likeCount: 'desc' as const }
    }[params.sort];
    
    const where: Prisma.OutfitWhereInput = {
      isPublic: true,
      deletedAt: null,
      ...(params.sort === 'trending' && {
        createdAt: { gte: new Date(Date.now() - 24 * 60 * 60 * 1000) }
      })
    };
    
    const [data, total] = await prisma.$transaction([
      prisma.outfit.findMany({
        where,
        orderBy,
        skip,
        take: params.limit,
        select: {
          id: true,
          name: true,
          previewUrl: true,
          likeCount: true,
          createdAt: true,
          user: {
            select: { username: true, avatarUrl: true }
          }
        }
      }),
      prisma.outfit.count({ where })
    ]);
    
    return { data, total };
  }
}
```

---

## 5. Mobile Uygulama Mimarisi

### 5.1 Navigation Tree

```
App
├── AuthStack (unauthenticated)
│   ├── WelcomeScreen          — splash + CTA
│   ├── LoginScreen            — email/password form
│   ├── RegisterScreen         — kayıt formu
│   └── ForgotPasswordScreen
│
└── MainTabs (authenticated) — Bottom Tab Navigator
    │
    ├── Tab: Play (GameStack)
    │   ├── DressupScreen          — ANA EKRAN: canvas giydirme
    │   │   ├── Modal: CategoryDrawer    — kategori seçimi (bottom sheet)
    │   │   ├── Modal: ItemPickerSheet   — o kategorinin itemları
    │   │   └── Modal: SaveOutfitModal   — kombinasyonu kaydetme
    │   └── OutfitPreviewScreen    — kayıtlı outfit detayı
    │
    ├── Tab: Discover (FeedStack)
    │   ├── FeedScreen             — public outfit akışı (FlatList)
    │   ├── OutfitDetailScreen     — outfit detay + like/save
    │   └── UserProfileScreen      — başkasının profili
    │
    ├── Tab: Wardrobe (WardrobeStack)
    │   ├── WardrobeScreen         — kendi envanter grid'i
    │   ├── CollectionScreen       — koleksiyon içeriği
    │   └── ItemDetailScreen       — item detay + satın alma
    │
    └── Tab: Profile (ProfileStack)
        ├── MyProfileScreen        — kendi profil + outfit listesi
        ├── EditProfileScreen      — profil düzenleme
        ├── AchievementsScreen     — başarımlar
        ├── SettingsScreen
        └── SettingsStack
            ├── AccountSettingsScreen
            ├── NotificationSettingsScreen
            └── AboutScreen
```

### 5.2 Zustand Store Tasarımı

```typescript
// stores/authStore.ts
interface AuthState {
  user: UserDTO | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  
  // Actions
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
  refreshAccessToken: () => Promise<string>;
  updateUser: (user: Partial<UserDTO>) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      isLoading: false,
      
      login: async (credentials) => {
        set({ isLoading: true });
        try {
          const { user, accessToken, refreshToken } = await authApi.login(credentials);
          set({ user, accessToken, refreshToken, isAuthenticated: true });
        } finally {
          set({ isLoading: false });
        }
      },
      
      logout: async () => {
        const { refreshToken } = get();
        if (refreshToken) await authApi.logout(refreshToken).catch(() => {});
        set({ user: null, accessToken: null, refreshToken: null, isAuthenticated: false });
      },
      
      refreshAccessToken: async () => {
        const { refreshToken } = get();
        if (!refreshToken) throw new Error('No refresh token');
        const { accessToken: newAccess, refreshToken: newRefresh } = 
          await authApi.refresh(refreshToken);
        set({ accessToken: newAccess, refreshToken: newRefresh });
        return newAccess;
      }
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => SecureStore), // expo-secure-store
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        isAuthenticated: state.isAuthenticated
      })
    }
  )
);

// stores/dressupStore.ts — Oyun durumu (persist gerekmez)
interface DressupState {
  // Canvas durumu
  selectedItems: Record<ClothingCategory, ClothingItemDTO | null>;
  activeCategory: ClothingCategory;
  
  // Actions
  selectItem: (category: ClothingCategory, item: ClothingItemDTO | null) => void;
  setActiveCategory: (category: ClothingCategory) => void;
  clearAll: () => void;
  loadOutfit: (outfit: OutfitDTO) => void;
  
  // Computed
  getLayeredItems: () => ClothingItemDTO[];
}

export const useDressupStore = create<DressupState>((set, get) => ({
  selectedItems: {
    HAIR: null, TOP: null, BOTTOM: null, DRESS: null,
    SHOES: null, ACCESSORY_HEAD: null, ACCESSORY_NECK: null,
    ACCESSORY_HAND: null, BACKGROUND: null, SKIN: null
  },
  activeCategory: 'TOP',
  
  selectItem: (category, item) =>
    set(state => ({
      selectedItems: { ...state.selectedItems, [category]: item }
    })),
  
  setActiveCategory: (category) => set({ activeCategory: category }),
  
  clearAll: () =>
    set({ selectedItems: Object.fromEntries(
      Object.keys(get().selectedItems).map(k => [k, null])
    ) as any }),
  
  loadOutfit: (outfit) => {
    const items = Object.fromEntries(
      outfit.slots.map(slot => [slot.category, slot.item])
    );
    set({ selectedItems: { ...get().selectedItems, ...items } as any });
  },
  
  getLayeredItems: () =>
    Object.values(get().selectedItems)
      .filter(Boolean)
      .sort((a, b) => a!.layerOrder - b!.layerOrder) as ClothingItemDTO[]
}));
```

### 5.3 React Query Hook Yapısı

```typescript
// hooks/queries/useOutfits.ts
export const outfitKeys = {
  all: ['outfits'] as const,
  feed: (sort: string) => [...outfitKeys.all, 'feed', sort] as const,
  detail: (id: string) => [...outfitKeys.all, 'detail', id] as const,
  user: (userId: string) => [...outfitKeys.all, 'user', userId] as const,
};

export const useOutfitFeed = (sort: 'popular' | 'recent' | 'trending') => {
  return useInfiniteQuery({
    queryKey: outfitKeys.feed(sort),
    queryFn: ({ pageParam = 1 }) => outfitApi.getFeed({ sort, page: pageParam }),
    getNextPageParam: (lastPage) =>
      lastPage.pagination.hasNext ? lastPage.pagination.page + 1 : undefined,
    staleTime: 2 * 60 * 1000,  // 2 dakika
  });
};

export const useCreateOutfit = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: outfitApi.create,
    onSuccess: (newOutfit) => {
      // Feed cache'ini invalidate et
      queryClient.invalidateQueries({ queryKey: outfitKeys.all });
      // Kullanıcının outfit listesini güncelle
      queryClient.invalidateQueries({ queryKey: outfitKeys.user(newOutfit.owner.id) });
    }
  });
};

export const useLikeOutfit = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ outfitId, isLiked }: { outfitId: string; isLiked: boolean }) =>
      isLiked ? outfitApi.unlike(outfitId) : outfitApi.like(outfitId),
    
    // Optimistic update
    onMutate: async ({ outfitId, isLiked }) => {
      await queryClient.cancelQueries({ queryKey: outfitKeys.detail(outfitId) });
      const prev = queryClient.getQueryData(outfitKeys.detail(outfitId));
      
      queryClient.setQueryData(outfitKeys.detail(outfitId), (old: OutfitDTO) => ({
        ...old,
        isLikedByMe: !isLiked,
        likeCount: old.likeCount + (isLiked ? -1 : 1)
      }));
      
      return { prev };
    },
    onError: (_, { outfitId }, ctx) => {
      queryClient.setQueryData(outfitKeys.detail(outfitId), ctx?.prev);
    },
    onSettled: (_, __, { outfitId }) => {
      queryClient.invalidateQueries({ queryKey: outfitKeys.detail(outfitId) });
    }
  });
};

// hooks/queries/useInventory.ts
export const inventoryKeys = {
  all: ['inventory'] as const,
  byCategory: (category: ClothingCategory) => [...inventoryKeys.all, category] as const,
};

export const useInventory = (category?: ClothingCategory) => {
  return useQuery({
    queryKey: category ? inventoryKeys.byCategory(category) : inventoryKeys.all,
    queryFn: () => inventoryApi.getAll(category),
    staleTime: 5 * 60 * 1000,  // Envanter sık değişmez, 5 dakika
  });
};
```

### 5.4 Axios Instance & Interceptor

```typescript
// lib/api/axios.ts

const axiosInstance = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL + '/api/v1',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' }
});

// Request interceptor — token ekleme
axiosInstance.interceptors.request.use((config) => {
  const { accessToken } = useAuthStore.getState();
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

// Response interceptor — token yenileme
let isRefreshing = false;
let failedQueue: Array<{ resolve: Function; reject: Function }> = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach(({ resolve, reject }) =>
    error ? reject(error) : resolve(token)
  );
  failedQueue = [];
};

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    if (
      error.response?.status === 401 &&
      error.response?.data?.error?.code === 'TOKEN_EXPIRED' &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;
      
      if (isRefreshing) {
        // Diğer istekler yenilenme bitene kadar kuyruğa girer
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then((token) => {
          originalRequest.headers.Authorization = `Bearer ${token}`;
          return axiosInstance(originalRequest);
        });
      }
      
      isRefreshing = true;
      
      try {
        const newToken = await useAuthStore.getState().refreshAccessToken();
        processQueue(null, newToken);
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return axiosInstance(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        useAuthStore.getState().logout();
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }
    
    return Promise.reject(error);
  }
);
```

### 5.5 Temel Shared Bileşenler

```
components/
├── ui/
│   ├── Button.tsx              — variant: primary/secondary/ghost, loading state
│   ├── Input.tsx               — label, error, secureText desteği
│   ├── Avatar.tsx              — CDN URL, fallback initials
│   ├── Badge.tsx               — rarity renk kodları (COMMON=gray, RARE=blue...)
│   ├── LoadingSpinner.tsx
│   └── EmptyState.tsx          — ikon + mesaj + CTA
│
├── outfit/
│   ├── DressupCanvas.tsx       — katmanlı SVG/Image renderer
│   ├── CategoryTab.tsx         — yatay kaydırmalı kategori seçici
│   ├── ItemCard.tsx            — envanter grid item (thumbnail + lock icon)
│   ├── OutfitCard.tsx          — feed card (preview + like + owner)
│   └── OutfitSaveModal.tsx
│
└── layout/
    ├── ScreenWrapper.tsx       — SafeAreaView + keyboard avoid
    ├── TabBarIcon.tsx
    └── HeaderRight.tsx
```

---

## 6. Web Sitesi Mimarisi

### 6.1 App Router Sayfa Yapısı

```
app/
│
├── layout.tsx                  — Root: font, theme provider, Toaster
├── page.tsx                    — Landing (SSG): hero + öne çıkan outfitler
│
├── (auth)/                     — Route Group: auth sayfaları (layout yok)
│   ├── login/
│   │   └── page.tsx            — CSR: form + zod + auth store
│   └── register/
│       └── page.tsx            — CSR: form
│
├── (main)/                     — Route Group: ana layout (navbar + footer)
│   ├── layout.tsx              — Navbar (server), Footer
│   │
│   ├── play/
│   │   ├── page.tsx            — CSR: giydirme oyunu (canvas)
│   │   └── loading.tsx
│   │
│   ├── discover/
│   │   ├── page.tsx            — SSR: outfit feed (ilk sayfa server'da)
│   │   ├── loading.tsx
│   │   └── [outfitId]/
│   │       ├── page.tsx        — SSR: outfit detay (SEO için server render)
│   │       └── opengraph-image.tsx  — OG görsel
│   │
│   ├── wardrobe/
│   │   └── page.tsx            — CSR (auth required): envanter
│   │
│   ├── collections/
│   │   ├── page.tsx            — SSG: koleksiyon listesi
│   │   └── [slug]/
│   │       ├── page.tsx        — SSG + revalidate: koleksiyon detayı
│   │       └── loading.tsx
│   │
│   └── profile/
│       ├── page.tsx            — CSR (auth required): kendi profil
│       └── [username]/
│           └── page.tsx        — SSR: public profil
│
├── (admin)/                    — Route Group: admin panel
│   ├── layout.tsx              — Admin sidebar + auth guard
│   ├── dashboard/page.tsx
│   ├── clothing/
│   │   ├── page.tsx            — CSR: tablo listesi
│   │   ├── new/page.tsx        — item ekleme formu
│   │   └── [id]/page.tsx       — düzenleme
│   └── collections/page.tsx
│
└── api/                        — Next.js Route Handlers (BFF katmanı)
    └── og/
        └── outfit/[id]/route.ts  — Dinamik OG görsel
```

### 6.2 Server vs Client Component Kararları

```
Sayfa                  | Strateji  | Gerekçe
-----------------------|-----------|------------------------------------------
/ (Landing)            | SSG       | Tamamen statik, CDN'den servis edilmeli
/discover              | SSR       | SEO kritik, sosyal paylaşım
/discover/[id]         | SSR       | OG meta tag'ları server'da oluşturulmalı
/collections/[slug]    | SSG+ISR   | İçerik nadiren değişir, revalidate: 3600
/play                  | CSR       | Canvas manipülasyonu, interaktif, SEO yok
/wardrobe              | CSR       | Auth-gated, kişisel, SEO yok
/profile               | CSR       | Auth-gated
/profile/[username]    | SSR       | Public profil, SEO
/(admin)/**            | CSR       | Dashboard, SEO gerekmez
```

### 6.3 SEO Meta Tag Stratejisi

```typescript
// app/(main)/discover/[outfitId]/page.tsx

export async function generateMetadata({ params }): Promise<Metadata> {
  const outfit = await getOutfit(params.outfitId);
  
  if (!outfit) return { title: 'Outfit Not Found' };
  
  return {
    title: `${outfit.name} | Barbie Dressup`,
    description: outfit.description || `${outfit.owner.username} tarafından oluşturulan harika kombinasyon`,
    openGraph: {
      title: outfit.name,
      description: outfit.description,
      images: [
        {
          url: outfit.previewUrl || '/og-default.jpg',
          width: 1200,
          height: 630,
          alt: outfit.name
        }
      ],
      type: 'website'
    },
    twitter: {
      card: 'summary_large_image',
      title: outfit.name,
      images: [outfit.previewUrl || '/og-default.jpg']
    }
  };
}

// app/(main)/collections/[slug]/page.tsx
export const revalidate = 3600;  // ISR: saatte bir yenile
export async function generateStaticParams() {
  const collections = await getCollections();
  return collections.map(c => ({ slug: c.slug }));
}
```

### 6.4 Tailwind Design Tokens

```typescript
// tailwind.config.ts
import type { Config } from 'tailwindcss'

export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Barbie renk pal