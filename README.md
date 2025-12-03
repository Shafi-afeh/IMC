# BOLOS - Bayar Online Langsung Selesai

Aplikasi finansial mahasiswa Indonesia terbaik untuk pembayaran UKT/SPP dengan AI chatbot BUDI.

## 🎯 Tentang BOLOS

BOLOS adalah super-app finansial mahasiswa Indonesia yang menggabungkan:
- 💰 Pembayaran UKT/SPP tanpa drama
- 🤖 AI chatbot BUDI (Bantuan Digital Instant) 
- 📊 Status tracking real-time
- 🎁 Dispensasi dan cicilan otomatis
- 📱 PWA dengan offline support

## ✨ Fitur Utama

### 🏠 Dashboard Premium
- Hero card dengan total tagihan semester
- Progress circle pembayaran
- Countdown deadline
- Activity timeline
- Quick action cards

### 💳 Smart Payment Experience
- Bottom sheet payment options
- Auto-detected dispensasi eligibility
- Multiple payment methods (QRIS, VA, E-wallet)
- Real-time countdown timer
- One-tap payments

### 🤖 BUDI AI Chatbot
- Floating bubble dengan pulse animation
- 200+ pre-trained responses
- Voice input support
- Quick reply chips
- Bahasa Indonesia natural

### 📋 Dispensation Request
- Auto-filled forms
- Document upload (KTM/SKTM)
- One-tap submission
- Real-time status tracking

### 🎨 Premium Design
- Glassmorphism effects
- Micro-interactions
- Haptic feedback
- Dark mode support
- iPhone 15 Pro optimized

## 🚀 Teknologi

- **Frontend**: HTML5, CSS3, JavaScript ES6+
- **Design System**: Inter font, custom color palette
- **PWA**: Service Worker, Web App Manifest
- **Animations**: CSS keyframes, transitions
- **Responsive**: Mobile-first design

## 📱 Installation

### Web App
1. Buka `index.html` di browser modern
2. Install sebagai PWA untuk experience terbaik

### Development
```bash
# Clone repository
git clone <repository-url>

# Buka di browser
open index.html

# Atau gunakan live server
npx live-server
```

## 🎨 Design System

### Color Palette
- **Primary Navy**: `#0C1B2A`
- **Accent Emerald**: `#00D09C`
- **Accent Gold**: `#FFB800`
- **Background Light**: `#F8FAFC`
- **Success**: `#48BB78`
- **Warning**: `#ED8936`
- **Error**: `#F56565`

### Typography
- **Headings**: Inter Black (900)
- **Body**: Inter Medium (500)
- **UI**: Inter Regular (400)

### Components
- Glassmorphism cards
- Gradient buttons
- Floating chatbot bubble
- Bottom sheets
- Timeline components

## 📊 Screens

1. **Splash Screen** - Animated logo with particles
2. **Login** - NIM + Password + Face ID
3. **Dashboard** - Hero card + action cards
4. **Payment Sheet** - Smart payment options
5. **Dispensation Form** - Auto-filled request
6. **Payment Methods** - QRIS, VA, E-wallet
7. **Status Tracker** - Timeline view
8. **BUDI Chatbot** - AI assistant

## 🔧 Configuration

### Environment Variables
```javascript
// API endpoints (simulated)
const API_BASE = 'https://api.bolos.id/v1';

// App configuration
const APP_CONFIG = {
  name: 'BOLOS',
  version: '1.0.0',
  timeout: 15000
};
```

### PWA Manifest
- Name: BOLOS - Bayar Online Langsung Selesai
- Theme Color: #00D09C
- Orientation: Portrait
- Display: Standalone

## 🤖 BUDI AI Features

### Capabilities
- Check remaining tagihan
- Dispensation eligibility check
- Deadline extension requests
- SKTM template generation
- Human staff transfer

### Sample Conversations
```
User: Cek tagihan saya
BUDI: Total tagihan kamu semester ini Rp 8.700.000. 
      Sudah dibayar Rp 5.200.000, sisa Rp 3.500.000. 
      Deadline masih 12 hari lagi! 📅

User: Dispensation eligible
BUDI: Berdasarkan data akademik kamu, kamu eligible untuk 
      dispensasi IPK ≥3.5! Kamu bisa hemat Rp 700.000. 
      Mau ajukan sekarang? 🎓
```

## 📱 Responsive Design

### Mobile (iPhone 15 Pro)
- Resolution: 1290×2796px
- Touch-optimized UI
- Haptic feedback
- Gesture support

### Tablet & Desktop
- Adaptive layout
- Mouse interactions
- Keyboard shortcuts
- Landscape support

## 🔒 Security Features

- Face ID authentication simulation
- Encrypted data transmission
- Session management
- Input validation
- XSS prevention

## 🌐 Browser Support

- Chrome 90+
- Safari 14+
- Firefox 88+
- Edge 90+

## 📈 Performance

- < 2s load time
- < 50KB initial bundle
- Service worker caching
- Lazy loading
- Optimized animations

## 🎯 Future Enhancements

- [ ] Real bank integration
- [ ] Biometric authentication
- [ ] Multi-language support
- [ ] Advanced analytics
- [ ] Offline transactions
- [ ] Voice commands

## 📞 Support

- **Email**: support@bolos.id
- **Chat**: BUDI AI Assistant
- **Help**: In-app documentation

## 📄 License

MIT License - see LICENSE file for details

---

**BOLOS — UKT selesai, hidup tenang.**
