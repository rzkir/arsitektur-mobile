# Arsitektur Mobile - Real Estate App

Aplikasi mobile real estate yang dibangun dengan React Native dan Expo, menampilkan properti, blog, favorit, dan pesan dengan arsitektur yang modern dan scalable.

## 📱 Overview

Aplikasi Arsitektur Mobile adalah platform real estate yang memungkinkan pengguna untuk:

- **Properties**: Melihat dan mencari properti real estate
- **Blog**: Membaca artikel dan tips properti
- **Favorites**: Menyimpan properti favorit
- **Messages**: Berkomunikasi dengan agen properti

## 🏗️ Arsitektur Aplikasi

### Tech Stack

- **Framework**: React Native 0.81.4
- **Expo**: ~54.0.10
- **Navigation**: Expo Router v6
- **Styling**: NativeWind (Tailwind CSS)
- **State Management**: React Context API
- **Animation**: Moti, React Native Reanimated
- **Backend**: Firebase + Custom API
- **HTTP Client**: Axios
- **Image Handling**: Expo Image Picker, Expo Camera
- **TypeScript**: v5.9.2

## 🚀 Fitur Utama

### 1. Properties (Properti)

- **Home Screen**: Dashboard utama dengan properti rekomendasi
- **Search**: Pencarian properti berdasarkan lokasi, tipe, dan kriteria
- **Filter**: Filter berdasarkan tipe properti, provinsi, dan fasilitas
- **Detail**: Halaman detail properti dengan galeri foto dan informasi lengkap
- **Location-based**: Menampilkan properti berdasarkan lokasi pengguna

### 2. Blog

- **Blog List**: Daftar artikel dan tips properti
- **Categories**: Kategori blog (Tips, News, Guide, dll)
- **Search**: Pencarian artikel
- **Detail**: Halaman detail artikel

### 3. Favorites (Favorit)

- **Favorites List**: Daftar properti yang disimpan sebagai favorit
- **Add/Remove**: Menambah dan menghapus dari favorit
- **Sync**: Sinkronisasi dengan backend

### 4. Messages (Pesan)

- **Chat List**: Daftar percakapan dengan agen
- **Real-time**: Chat real-time dengan agen properti
- **Notifications**: Notifikasi pesan baru

### 5. Profile Management (Manajemen Profil)

- **Profile Photo**: Upload foto profil dari kamera atau galeri
- **Edit Profile**: Ubah nama, nomor telepon, dan password
- **Phone Verification**: Verifikasi nomor telepon dengan OTP
- **Image Upload**: Integrasi dengan custom API endpoint untuk upload gambar
- **Real-time Sync**: Sinkronisasi data profil dengan Firebase Auth dan Firestore

### Backend Integration

Aplikasi menggunakan:

- **Firebase**: Authentication dan Firestore database
- **Custom API**: Image upload dengan endpoint http://localhost:3000/api/upload
- **Axios**: HTTP client untuk API requests
- **Real-time Sync**: Sinkronisasi data antara Firebase dan custom backend

### Permissions

Aplikasi memerlukan izin:

- **Camera**: Untuk mengambil foto properti dan foto profil
- **Photo Library**: Untuk memilih foto dari galeri
- **Location**: Untuk menampilkan properti di sekitar pengguna
- **Storage**: Untuk menyimpan data lokal

## 🎨 UI/UX Features

### Design System

- **Theme**: Dark/Light mode support
- **Colors**: Primary blue (#2563eb), accent colors
- **Typography**: Custom font system
- **Components**: Reusable component library

### Profile Photo Management

- **Image Picker**: Elegant camera dan gallery selection
- **Loading States**: Beautiful loading animations during upload
- **Error Handling**: User-friendly error messages
- **Real-time Preview**: Instant photo preview after selection
- **Responsive UI**: Adaptive untuk berbagai ukuran layar

### Animations

- **Moti**: Smooth animations untuk transisi
- **Reanimated**: Performance-optimized animations
- **Lottie**: Custom animations untuk loading states

### Responsive Design

- **Adaptive Layout**: Menyesuaikan dengan berbagai ukuran layar
- **Safe Areas**: Support untuk notch dan status bar
- **Orientation**: Portrait mode optimized

## 🔐 Authentication & Security

### Auth Flow

1. **Splash Screen**: Loading dan inisialisasi
2. **Permission Setup**: Request permissions yang diperlukan
3. **Authentication**: Login/Register dengan Firebase
4. **Main App**: Navigasi ke aplikasi utama

### Security Features

- **Firebase Auth**: Secure authentication
- **Token Management**: JWT token handling
- **Data Validation**: Input validation dan sanitization
- **Permission Management**: Granular permission control

## 📊 State Management

### Context Providers

- **AuthContext**: User authentication state
- **PermissionContext**: App permissions state
- **ThemeProvider**: Theme management

### Data Flow

```
API → Context → Components → UI
```

## 🚀 Performance Optimizations

### Image Optimization

- **Expo Image**: Optimized image loading
- **Custom Upload API**: Efficient image upload dengan axios
- **Lazy Loading**: Load images on demand
- **Caching**: Image caching untuk performa

### Code Splitting

- **Lazy Loading**: Load screens on demand
- **Bundle Optimization**: Optimized bundle size

### Memory Management

- **Cleanup**: Proper cleanup pada unmount
- **Memory Leaks**: Prevention dan monitoring

## ⚙️ Environment Setup

### Required Environment Variables

Buat file `.env` di root project:

```env
# API Configuration
EXPO_PUBLIC_API=http://localhost:3000/api
EXPO_PUBLIC_API_SECRET=your_api_secret_here

# Firebase Configuration (optional - sudah dikonfigurasi)
EXPO_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
```

### Image Upload API

Aplikasi menggunakan custom API endpoint untuk upload gambar:

- **Endpoint**: `POST /api/upload`
- **Authentication**: Bearer token
- **Response**: `{ url: "uploaded_image_url" }`
- **Supported**: JPEG, PNG, WebP formats
- **Max Size**: Sesuai konfigurasi server

### Code Quality

- **ESLint**: Code linting
- **Prettier**: Code formatting
- **TypeScript**: Type safety
- **Husky**: Git hooks

## 📚 API Documentation

### Properties API

```typescript
// Fetch properties
GET /api/properties?page=1&limit=10

// Search properties
GET /api/properties/search?q=keyword&type=house

// Get property details
GET /api/properties/:slug
```

### Blog API

```typescript
// Fetch blogs
GET /api/blogs?page=1&limit=10

// Get blog details
GET /api/blogs/:slug
```

### Code Standards

- Follow TypeScript best practices
- Use functional components dengan hooks
- Implement proper error handling
- Write comprehensive comments
- Follow naming conventions

## 📄 License

This project is licensed under the MIT License.

## 👥 Team

- **Frontend**: React Native, Expo
- **Backend**: Firebase
- **Design**: Custom UI/UX
- **DevOps**: Expo Build Service

## 📞 Support & Kontak

Untuk pertanyaan, dukungan, dan informasi lebih lanjut, silakan hubungi kami melalui:

### 📱 Media Sosial

- **WhatsApp**: [+62 831-5010-2523](https://wa.me/6283150102523)
- **Instagram**: [@rzkir.20](https://instagram.com/rzkir.20)
- **TikTok**: [@rzkir.20](https://tiktok.com/@rzkir.20)

### 🌐 Website Resmi

- **Website**: [https://spacedigitalia.my.id](https://spacedigitalia.my.id)
- **Email**: spacedigitalia@gmail.com
- **Help Center**: [https://spacedigitalia.my.id/hubungi-kami](https://spacedigitalia.my.id/hubungi-kami)

### ⏰ Jam Operasional

- **Senin - Jumat**: 08:00 - 17:00 WIB
- **Sabtu**: 08:00 - 12:00 WIB
- **Minggu**: Tutup

---

**Arsitektur Mobile** - Real Estate App v1.0.0
Built with ❤️ using React Native & Expo
